import { Buffer } from "node:buffer";
import {
  CpanelUapiError,
  CpanelUapiHttpError,
  CpanelUapiResultError,
} from "../errors/cpanel-uapi-error";
import type { CpanelUapiAuth } from "../types/auth";
import type { CpanelUapiClientOptions, FetchLike } from "../types/client";
import type {
  UapiFailureResponse,
  UapiMetadata,
  UapiResponse,
} from "../types/uapi";
import type { ExecuteRequest } from "./request";
import { applyParams, buildExecutePath } from "./request";

interface ParsedBody {
  readonly body: unknown;
  readonly isJson: boolean;
  readonly rawText: string | null;
}

export class CpanelUapiTransport {
  readonly #auth: CpanelUapiAuth;
  readonly #baseUrl: string;
  readonly #fetchImpl: FetchLike;
  readonly #headers: HeadersInit | undefined;
  readonly #userAgent: string | undefined;

  public constructor(options: CpanelUapiClientOptions) {
    this.#auth = options.auth;
    this.#baseUrl = normalizeBaseUrl(options.baseUrl);
    this.#fetchImpl = options.fetch ?? fetch;
    this.#headers = options.headers;
    this.#userAgent = options.userAgent;
  }

  public async execute<TData>(
    request: ExecuteRequest,
  ): Promise<UapiResponse<TData>> {
    const method = request.method ?? "GET";
    const url = applyParams(
      new URL(buildExecutePath(request.module, request.func), this.#baseUrl),
      request.params,
    );
    const init: RequestInit = {
      method,
      headers: this.buildHeaders(request.headers),
    };

    if (request.signal) {
      init.signal = request.signal;
    }

    const response = await this.#fetchImpl(url, init);
    const parsed = await parseBody(response);

    if (!response.ok) {
      throw new CpanelUapiHttpError(
        `cPanel UAPI request failed with status ${response.status}`,
        {
          status: response.status,
          url: response.url || url.toString(),
          method,
          body: parsed.isJson ? parsed.body : null,
          rawBody: parsed.isJson ? null : parsed.rawText,
        },
      );
    }

    if (!parsed.isJson) {
      throw new CpanelUapiError(
        `Expected a JSON response from ${request.module}.${request.func}`,
      );
    }

    const envelope = assertUapiEnvelope<TData>(
      parsed.body,
      request.module,
      request.func,
    );

    if (envelope.result.status !== 1) {
      throw new CpanelUapiResultError(
        buildResultErrorMessage(
          envelope.module,
          envelope.func,
          envelope.result.errors,
        ),
        {
          module: envelope.module,
          func: envelope.func,
          errors: envelope.result.errors,
          messages: envelope.result.messages,
          warnings: envelope.result.warnings,
          metadata: envelope.result.metadata,
        },
      );
    }

    return envelope as UapiResponse<TData>;
  }

  private buildHeaders(headers?: HeadersInit): Headers {
    const merged = new Headers(this.#headers);

    merged.set("Accept", "application/json");
    merged.set("Authorization", buildAuthorizationHeader(this.#auth));

    if (this.#userAgent) {
      merged.set("User-Agent", this.#userAgent);
    }

    const requestHeaders = new Headers(headers);
    for (const [key, value] of requestHeaders.entries()) {
      merged.set(key, value);
    }

    return merged;
  }
}

function normalizeBaseUrl(baseUrl: string | URL): string {
  const normalized = new URL(baseUrl.toString());
  const pathname = normalized.pathname.replace(/\/+$/, "");
  normalized.pathname =
    pathname.endsWith("/execute") || pathname === "/execute"
      ? `${pathname}/`
      : pathname.length === 0
        ? "/"
        : `${pathname}/`;

  return normalized.toString();
}

function buildAuthorizationHeader(auth: CpanelUapiAuth): string {
  if (auth.kind === "apiToken") {
    return `cpanel ${auth.username}:${auth.token}`;
  }

  const token = Buffer.from(
    `${auth.username}:${auth.password}`,
    "utf8",
  ).toString("base64");

  return `Basic ${token}`;
}

async function parseBody(response: Response): Promise<ParsedBody> {
  const rawText = await response.text();
  if (rawText.length === 0) {
    return {
      body: null,
      isJson: true,
      rawText: null,
    };
  }

  try {
    return {
      body: JSON.parse(rawText),
      isJson: true,
      rawText,
    };
  } catch {
    return {
      body: null,
      isJson: false,
      rawText,
    };
  }
}

function assertUapiEnvelope<TData>(
  value: unknown,
  moduleName: string,
  functionName: string,
): UapiFailureResponse {
  if (!isRecord(value)) {
    throw new CpanelUapiError(
      `Invalid UAPI response envelope from ${moduleName}.${functionName}`,
    );
  }

  const result = value.result;
  if (!isRecord(result) || typeof result.status !== "number") {
    throw new CpanelUapiError(
      `Invalid UAPI result envelope from ${moduleName}.${functionName}`,
    );
  }

  const apiversion = value.apiversion;
  const responseModule =
    typeof value.module === "string" ? value.module : moduleName;
  const responseFunc =
    typeof value.func === "string" ? value.func : functionName;

  if (typeof apiversion !== "number") {
    throw new CpanelUapiError(
      `Invalid UAPI response envelope from ${moduleName}.${functionName}`,
    );
  }

  return {
    apiversion,
    module: responseModule,
    func: responseFunc,
    result: {
      status: result.status,
      data: (result as { data?: TData }).data ?? null,
      errors: readStringList(result.errors),
      messages: readStringList(result.messages),
      warnings: readStringList(result.warnings),
      metadata: readMetadata(result.metadata),
    },
  };
}

function buildResultErrorMessage(
  moduleName: string,
  functionName: string,
  errors: null | string[],
): string {
  const detail = errors?.[0];
  if (detail) {
    return `cPanel UAPI ${moduleName}.${functionName} failed: ${detail}`;
  }

  return `cPanel UAPI ${moduleName}.${functionName} failed`;
}

function readStringList(value: unknown): null | string[] {
  if (value === null || value === undefined) {
    return null;
  }

  if (
    !Array.isArray(value) ||
    value.some((entry) => typeof entry !== "string")
  ) {
    throw new CpanelUapiError("Invalid UAPI message payload");
  }

  return [...value];
}

function readMetadata(value: unknown): null | UapiMetadata {
  if (value === null || value === undefined) {
    return null;
  }

  if (!isRecord(value)) {
    throw new CpanelUapiError("Invalid UAPI metadata payload");
  }

  return { ...value };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
