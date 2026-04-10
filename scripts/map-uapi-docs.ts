import { mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const SITE_ORIGIN = "https://api.docs.cpanel.net";
const OUTPUT_ROOT = path.resolve("docs/cpanel-uapi");
const MIRROR_ROOT = path.join(OUTPUT_ROOT, "mirror");
const SOURCE_ROOT = path.join(OUTPUT_ROOT, "source");
const MAP_PATH = path.join(OUTPUT_ROOT, "map.json");
const README_PATH = path.join(OUTPUT_ROOT, "README.md");
const LLMS_URL = new URL("/llms.txt", SITE_ORIGIN);
const SITEMAP_URL = new URL("/sitemap.xml", SITE_ORIGIN);
const OPENAPI_URL = new URL(
  "/_spec/specifications/cpanel.openapi.yaml",
  SITE_ORIGIN,
);
const CONCURRENCY = 8;

const ALLOWED_PATH_PREFIXES = ["/cpanel/", "/specifications/cpanel.openapi"];
const SEED_PATHS = [
  "/cpanel/introduction.md",
  "/specifications/cpanel.openapi.md",
];

type Heading = {
  depth: number;
  text: string;
};

type PageKind = "guide" | "reference-root" | "reference-section" | "operation";

type PageRecord = {
  breadcrumb: string | null;
  crawlableLinks: string[];
  endpoint: string | null;
  externalLinks: string[];
  headings: Heading[];
  kind: PageKind;
  localPath: string;
  markdownUrl: string;
  pageUrl: string;
  security: string | null;
  sourcePaths: string[];
  title: string;
  version: string | null;
};

type MapFile = {
  counts: {
    guides: number;
    operations: number;
    referenceRoots: number;
    referenceSections: number;
    totalPages: number;
  };
  generatedAt: string;
  pages: PageRecord[];
  seeds: string[];
  source: {
    llmsTxt: string;
    openapiYaml: string;
    sitemapXml: string;
  };
};

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchText(url: URL | string): Promise<string> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Failed to fetch ${response.url}: ${response.status}`);
  }

  return response.text();
}

function normalizePageUrl(rawHref: string, baseUrl: string): string | null {
  if (!rawHref || rawHref.startsWith("#")) {
    return null;
  }

  let url: URL;

  try {
    url = new URL(rawHref, baseUrl);
  } catch {
    return null;
  }

  if (url.origin !== SITE_ORIGIN) {
    return null;
  }

  url.hash = "";
  url.search = "";

  if (url.pathname.endsWith("/")) {
    url.pathname = url.pathname.slice(0, -1);
  }

  if (url.pathname === "") {
    return null;
  }

  const isAllowed = ALLOWED_PATH_PREFIXES.some((prefix) =>
    url.pathname.startsWith(prefix),
  );

  if (!isAllowed) {
    return null;
  }

  if (!url.pathname.endsWith(".md")) {
    url.pathname = `${url.pathname}.md`;
  }

  return url.toString();
}

function toPageUrl(markdownUrl: string): string {
  const url = new URL(markdownUrl);

  if (url.pathname.endsWith(".md")) {
    url.pathname = url.pathname.slice(0, -3);
  }

  return url.toString();
}

function toLocalMirrorPath(markdownUrl: string): string {
  const pathname = new URL(markdownUrl).pathname.replace(/^\//u, "");
  return path.join(MIRROR_ROOT, pathname);
}

function extractMarkdownLinks(markdown: string): string[] {
  const links: string[] = [];

  for (let index = 0; index < markdown.length; index += 1) {
    if (markdown[index] !== "[") {
      continue;
    }

    const closingBracket = markdown.indexOf("](", index);

    if (closingBracket === -1) {
      continue;
    }

    let cursor = closingBracket + 2;
    let depth = 1;
    let destination = "";

    while (cursor < markdown.length && depth > 0) {
      const character = markdown[cursor];

      if (character === "(") {
        depth += 1;
        destination += character;
      } else if (character === ")") {
        depth -= 1;

        if (depth > 0) {
          destination += character;
        }
      } else {
        destination += character;
      }

      cursor += 1;
    }

    if (depth !== 0) {
      continue;
    }

    const trimmed = destination.trim();

    if (trimmed.length > 0) {
      links.push(trimmed);
    }

    index = cursor - 1;
  }

  return links;
}

function extractSitemapLinks(xml: string): string[] {
  const matches = xml.matchAll(/<loc>(.*?)<\/loc>/gu);
  return [...matches].flatMap((match) => match[1] ?? []);
}

function extractHeadings(markdown: string): Heading[] {
  const headings: Heading[] = [];

  for (const line of markdown.split("\n")) {
    const match = /^(#{1,6})\s+(.*)$/u.exec(line.trim());

    if (!match) {
      continue;
    }

    const hashes = match[1] ?? "";
    const text = match[2] ?? "";

    headings.push({
      depth: hashes.length,
      text: text.trim(),
    });
  }

  return headings;
}

function extractValue(markdown: string, label: string): string | null {
  const match = new RegExp(`^${label}:\\s+(.+)$`, "mu").exec(markdown);
  return match?.[1]?.trim() ?? null;
}

function extractBreadcrumb(markdown: string): string | null {
  const lines = markdown
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (lines.length < 2) {
    return null;
  }

  const candidate = lines[1] ?? null;

  if (!candidate) {
    return null;
  }

  return candidate.includes("/") ? candidate : null;
}

function classifyPage(markdownUrl: string, markdown: string): PageKind {
  const pathname = new URL(markdownUrl).pathname;

  if (pathname === "/specifications/cpanel.openapi.md") {
    return "reference-root";
  }

  if (pathname.startsWith("/cpanel/")) {
    return "guide";
  }

  if (markdown.includes("\nEndpoint: ")) {
    return "operation";
  }

  return "reference-section";
}

async function ensureParentDirectory(filePath: string): Promise<void> {
  await mkdir(path.dirname(filePath), { recursive: true });
}

async function writeTextFile(filePath: string, content: string): Promise<void> {
  await ensureParentDirectory(filePath);
  await writeFile(filePath, content, "utf8");
}

function createReadme(map: MapFile): string {
  const guidePages = map.pages.filter((page) => page.kind === "guide");
  const sectionPages = map.pages.filter(
    (page) =>
      page.kind === "reference-root" || page.kind === "reference-section",
  );
  const sampleOperations = map.pages
    .filter((page) => page.kind === "operation")
    .slice(0, 10);

  const lines = [
    "# cPanel UAPI local map",
    "",
    `Generated: ${map.generatedAt}`,
    "",
    "## Scope",
    "",
    `- Source seed: ${toPageUrl(`${SITE_ORIGIN}${SEED_PATHS[0]}`)}`,
    `- Markdown seed list: ${map.source.llmsTxt}`,
    `- OpenAPI source: ${map.source.openapiYaml}`,
    `- Sitemap source: ${map.source.sitemapXml}`,
    "",
    "## Counts",
    "",
    `- Total pages: ${map.counts.totalPages}`,
    `- Guides: ${map.counts.guides}`,
    `- Reference roots: ${map.counts.referenceRoots}`,
    `- Reference sections: ${map.counts.referenceSections}`,
    `- Operations: ${map.counts.operations}`,
    "",
    "## Files",
    "",
    "- `mirror/`: Markdown mirror of the crawled UAPI docs.",
    "- `source/llms.txt`: Upstream `llms.txt` snapshot used for seeds.",
    "- `source/sitemap.xml`: Upstream sitemap snapshot used for full coverage.",
    "- `source/cpanel.openapi.yaml`: Upstream OpenAPI YAML snapshot.",
    "- `map.json`: Machine-readable index with metadata and link graph.",
    "",
    "## Guide pages",
    "",
    ...guidePages.map(
      (page) =>
        `- ${page.title}: \`${path.relative(OUTPUT_ROOT, page.localPath)}\``,
    ),
    "",
    "## Reference overview",
    "",
    ...sectionPages
      .slice(0, 25)
      .map(
        (page) =>
          `- ${page.title}: \`${path.relative(OUTPUT_ROOT, page.localPath)}\``,
      ),
    "",
    "## Sample operations",
    "",
    ...sampleOperations.map((page) => {
      const endpoint = page.endpoint ?? "unknown endpoint";
      return `- ${endpoint}: \`${path.relative(OUTPUT_ROOT, page.localPath)}\``;
    }),
    "",
    "## Regenerate",
    "",
    "```bash",
    "bun run docs:map:uapi",
    "```",
    "",
  ];

  return lines.join("\n");
}

async function main(): Promise<void> {
  const generatedAt = new Date().toISOString();

  console.log("Fetching seed sources...");
  const [llmsText, sitemapXml, openapiYaml] = await Promise.all([
    fetchText(LLMS_URL),
    fetchText(SITEMAP_URL),
    fetchText(OPENAPI_URL),
  ]);

  await rm(OUTPUT_ROOT, { force: true, recursive: true });
  await mkdir(OUTPUT_ROOT, { recursive: true });
  await mkdir(MIRROR_ROOT, { recursive: true });
  await mkdir(SOURCE_ROOT, { recursive: true });

  await Promise.all([
    writeTextFile(path.join(SOURCE_ROOT, "llms.txt"), llmsText),
    writeTextFile(path.join(SOURCE_ROOT, "sitemap.xml"), sitemapXml),
    writeTextFile(path.join(SOURCE_ROOT, "cpanel.openapi.yaml"), openapiYaml),
  ]);

  const discoveredFrom = new Map<string, Set<string>>();
  const queue: string[] = [];
  const queued = new Set<string>();
  const pages = new Map<string, PageRecord>();

  const enqueue = (markdownUrl: string, sourcePath: string) => {
    const sources = discoveredFrom.get(markdownUrl) ?? new Set<string>();
    sources.add(sourcePath);
    discoveredFrom.set(markdownUrl, sources);

    if (queued.has(markdownUrl)) {
      return;
    }

    queued.add(markdownUrl);
    queue.push(markdownUrl);
  };

  for (const seedPath of SEED_PATHS) {
    enqueue(new URL(seedPath, SITE_ORIGIN).toString(), "seed");
  }

  for (const rawHref of extractMarkdownLinks(llmsText)) {
    const normalized = normalizePageUrl(rawHref, LLMS_URL.toString());

    if (normalized) {
      enqueue(normalized, "/llms.txt");
    }
  }

  for (const rawHref of extractSitemapLinks(sitemapXml)) {
    const normalized = normalizePageUrl(rawHref, SITEMAP_URL.toString());

    if (normalized) {
      enqueue(normalized, "/sitemap.xml");
    }
  }

  console.log(`Queued ${queue.length} initial pages.`);

  while (queue.length > 0) {
    const batch = queue.splice(0, CONCURRENCY);

    await Promise.all(
      batch.map(async (markdownUrl) => {
        console.log(`Fetching ${markdownUrl}`);

        const markdown = await fetchText(markdownUrl);
        const localPath = toLocalMirrorPath(markdownUrl);

        await writeTextFile(localPath, markdown);

        const crawlableLinks = new Set<string>();
        const externalLinks = new Set<string>();

        for (const rawHref of extractMarkdownLinks(markdown)) {
          const normalized = normalizePageUrl(rawHref, markdownUrl);

          if (normalized) {
            crawlableLinks.add(normalized);
            enqueue(normalized, new URL(markdownUrl).pathname);
            continue;
          }

          try {
            const absolute = new URL(rawHref, markdownUrl);
            absolute.hash = "";
            absolute.search = "";
            externalLinks.add(absolute.toString());
          } catch {}
        }

        const headings = extractHeadings(markdown);
        const title = headings[0]?.text ?? new URL(markdownUrl).pathname;

        pages.set(markdownUrl, {
          breadcrumb: extractBreadcrumb(markdown),
          crawlableLinks: [...crawlableLinks].sort(),
          endpoint: extractValue(markdown, "Endpoint"),
          externalLinks: [...externalLinks].sort(),
          headings,
          kind: classifyPage(markdownUrl, markdown),
          localPath,
          markdownUrl,
          pageUrl: toPageUrl(markdownUrl),
          security: extractValue(markdown, "Security"),
          sourcePaths: [
            ...(discoveredFrom.get(markdownUrl) ?? new Set<string>()),
          ].sort(),
          title,
          version: extractValue(markdown, "Version"),
        });

        await sleep(25);
      }),
    );
  }

  const pageList = [...pages.values()].sort((left, right) =>
    left.markdownUrl.localeCompare(right.markdownUrl),
  );

  const map: MapFile = {
    counts: {
      guides: pageList.filter((page) => page.kind === "guide").length,
      operations: pageList.filter((page) => page.kind === "operation").length,
      referenceRoots: pageList.filter((page) => page.kind === "reference-root")
        .length,
      referenceSections: pageList.filter(
        (page) => page.kind === "reference-section",
      ).length,
      totalPages: pageList.length,
    },
    generatedAt,
    pages: pageList,
    seeds: SEED_PATHS.map((seedPath) => `${SITE_ORIGIN}${seedPath}`),
    source: {
      llmsTxt: LLMS_URL.toString(),
      openapiYaml: OPENAPI_URL.toString(),
      sitemapXml: SITEMAP_URL.toString(),
    },
  };

  await Promise.all([
    writeTextFile(MAP_PATH, `${JSON.stringify(map, null, 2)}\n`),
    writeTextFile(README_PATH, createReadme(map)),
  ]);

  console.log(
    `Done. Mirrored ${map.counts.totalPages} pages into ${path.relative(process.cwd(), OUTPUT_ROOT)}.`,
  );
}

await main();
