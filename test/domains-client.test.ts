import { describe, expect, test } from "bun:test";
import { CpanelUapiClient } from "../src/client/cpanel-uapi-client";

describe("DomainsClient", () => {
  test("maps addSubdomain to SubDomain.addsubdomain", async () => {
    let requestUrl: string | undefined;

    const client = new CpanelUapiClient({
      baseUrl: "https://example.com:2083",
      auth: {
        kind: "apiToken",
        username: "rafael",
        token: "secret-token",
      },
      fetch: async (input) => {
        requestUrl = String(input);

        return jsonResponse({
          apiversion: 3,
          module: "SubDomain",
          func: "addsubdomain",
          result: {
            status: 1,
            data: null,
            errors: null,
            messages: null,
            warnings: null,
            metadata: null,
          },
        });
      },
    });

    await client.domains.addSubdomain({
      domain: "blog",
      rootdomain: "example.com",
      canoff: true,
    });

    expect(requestUrl).toBe(
      "https://example.com:2083/execute/SubDomain/addsubdomain?domain=blog&rootdomain=example.com&canoff=1",
    );
  });

  test("maps listDomains to DomainInfo.list_domains", async () => {
    let requestUrl: string | undefined;

    const client = new CpanelUapiClient({
      baseUrl: "https://example.com:2083",
      auth: {
        kind: "apiToken",
        username: "rafael",
        token: "secret-token",
      },
      fetch: async (input) => {
        requestUrl = String(input);

        return jsonResponse({
          apiversion: 3,
          module: "DomainInfo",
          func: "list_domains",
          result: {
            status: 1,
            data: {
              addon_domains: [],
              main_domain: "example.com",
              parked_domains: [],
              sub_domains: ["blog.example.com"],
              is_temporary: {},
            },
            errors: null,
            messages: null,
            warnings: null,
            metadata: null,
          },
        });
      },
    });

    const response = await client.domains.listDomains({
      hide_temporary_domains: true,
    });

    expect(requestUrl).toBe(
      "https://example.com:2083/execute/DomainInfo/list_domains?hide_temporary_domains=1",
    );
    expect(response.result.data.main_domain).toBe("example.com");
  });

  test("maps convertTemporaryToRegistered to POST Domain.convert_temporary_to_registered", async () => {
    let requestUrl: string | undefined;
    let requestMethod: string | undefined;

    const client = new CpanelUapiClient({
      baseUrl: "https://example.com:2083",
      auth: {
        kind: "apiToken",
        username: "rafael",
        token: "secret-token",
      },
      fetch: async (input, init) => {
        requestUrl = String(input);
        requestMethod = init?.method;

        return jsonResponse({
          apiversion: 3,
          module: "Domain",
          func: "convert_temporary_to_registered",
          result: {
            status: 1,
            data: {
              message: "converted",
            },
            errors: null,
            messages: null,
            warnings: null,
            metadata: null,
          },
        });
      },
    });

    const response = await client.domains.convertTemporaryToRegistered({
      domain: "temp.cpanel.site",
      registered: "example.com",
    });

    expect(requestMethod).toBe("POST");
    expect(requestUrl).toBe(
      "https://example.com:2083/execute/Domain/convert_temporary_to_registered?domain=temp.cpanel.site&registered=example.com",
    );
    expect(response.result.data.message).toBe("converted");
  });
});

function jsonResponse(body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
    },
  });
}
