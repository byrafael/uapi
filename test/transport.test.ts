import { describe, expect, test } from "bun:test";
import { CpanelUapiTransport } from "../src/client/transport";
import { CpanelUapiResultError } from "../src/errors/cpanel-uapi-error";

describe("CpanelUapiTransport", () => {
  test("builds the cPanel API token authorization header", async () => {
    let headers: Headers | undefined;

    const transport = new CpanelUapiTransport({
      baseUrl: "https://example.com:2083",
      auth: {
        kind: "apiToken",
        username: "rafael",
        token: "secret-token",
      },
      fetch: async (_input, init) => {
        headers = new Headers(init?.headers);

        return jsonResponse({
          apiversion: 3,
          module: "Variables",
          func: "get_user_information",
          result: {
            status: 1,
            data: {
              user: "rafael",
            },
            errors: null,
            messages: null,
            warnings: null,
            metadata: null,
          },
        });
      },
    });

    await transport.execute({
      module: "Variables",
      func: "get_user_information",
    });

    expect(headers?.get("Authorization")).toBe("cpanel rafael:secret-token");
    expect(headers?.get("Accept")).toBe("application/json");
  });

  test("builds the basic authorization header", async () => {
    let headers: Headers | undefined;

    const transport = new CpanelUapiTransport({
      baseUrl: "https://example.com:2083",
      auth: {
        kind: "basic",
        username: "rafael",
        password: "hunter2",
      },
      fetch: async (_input, init) => {
        headers = new Headers(init?.headers);

        return jsonResponse({
          apiversion: 3,
          module: "Variables",
          func: "get_user_information",
          result: {
            status: 1,
            data: {},
            errors: null,
            messages: null,
            warnings: null,
            metadata: null,
          },
        });
      },
    });

    await transport.execute({
      module: "Variables",
      func: "get_user_information",
    });

    expect(headers?.get("Authorization")).toBe("Basic cmFmYWVsOmh1bnRlcjI=");
  });

  test("normalizes host-only base URLs onto /execute", async () => {
    let requestUrl: string | undefined;

    const transport = new CpanelUapiTransport({
      baseUrl: "https://example.com:2083",
      auth: {
        kind: "apiToken",
        username: "rafael",
        token: "secret-token",
      },
      fetch: async (input) => {
        requestUrl = String(input);
        return successEnvelopeResponse();
      },
    });

    await transport.execute({
      module: "Variables",
      func: "get_user_information",
    });

    expect(requestUrl).toBe(
      "https://example.com:2083/execute/Variables/get_user_information",
    );
  });

  test("preserves /execute base URLs and serializes query params", async () => {
    let requestUrl: string | undefined;

    const transport = new CpanelUapiTransport({
      baseUrl: "https://example.com:2083/execute/",
      auth: {
        kind: "apiToken",
        username: "rafael",
        token: "secret-token",
      },
      fetch: async (input) => {
        requestUrl = String(input);
        return successEnvelopeResponse();
      },
    });

    await transport.execute({
      module: "Variables",
      func: "get_user_information",
      params: {
        name: "rafael",
        limit: 10,
        enabled: true,
        disabled: false,
        multi: ["alpha", 2, false],
        ignoredNull: null,
        ignoredUndefined: undefined,
      },
    });

    expect(requestUrl).toBe(
      "https://example.com:2083/execute/Variables/get_user_information?name=rafael&limit=10&enabled=1&disabled=0&multi=alpha&multi=2&multi=0",
    );
  });

  test("supports POST requests while keeping params in the query string", async () => {
    let requestUrl: string | undefined;
    let requestMethod: string | undefined;

    const transport = new CpanelUapiTransport({
      baseUrl: "https://example.com:2083",
      auth: {
        kind: "apiToken",
        username: "rafael",
        token: "secret-token",
      },
      fetch: async (input, init) => {
        requestUrl = String(input);
        requestMethod = init?.method;
        return successEnvelopeResponse();
      },
    });

    await transport.execute({
      module: "Domain",
      func: "convert_temporary_to_registered",
      method: "POST",
      params: {
        domain: "temp.cpanel.site",
        registered: "example.com",
      },
    });

    expect(requestMethod).toBe("POST");
    expect(requestUrl).toBe(
      "https://example.com:2083/execute/Domain/convert_temporary_to_registered?domain=temp.cpanel.site&registered=example.com",
    );
  });

  test("returns successful typed responses", async () => {
    const transport = new CpanelUapiTransport({
      baseUrl: "https://example.com:2083",
      auth: {
        kind: "apiToken",
        username: "rafael",
        token: "secret-token",
      },
      fetch: async () =>
        jsonResponse({
          apiversion: 3,
          module: "Variables",
          func: "get_user_information",
          result: {
            status: 1,
            data: {
              user: "rafael",
            },
            errors: null,
            messages: ["ok"],
            warnings: null,
            metadata: {
              source: "test",
            },
          },
        }),
    });

    const response = await transport.execute<{ user: string }>({
      module: "Variables",
      func: "get_user_information",
    });

    expect(response.result.data.user).toBe("rafael");
    expect(response.result.messages).toEqual(["ok"]);
  });

  test("preserves non-JSON response bodies on HTTP errors", async () => {
    const transport = new CpanelUapiTransport({
      baseUrl: "https://example.com:2083",
      auth: {
        kind: "apiToken",
        username: "rafael",
        token: "secret-token",
      },
      fetch: async () =>
        new Response("upstream exploded", {
          status: 500,
          headers: {
            "Content-Type": "text/plain",
          },
        }),
    });

    await expect(
      transport.execute({
        module: "Variables",
        func: "get_user_information",
      }),
    ).rejects.toMatchObject({
      status: 500,
      method: "GET",
      rawBody: "upstream exploded",
      body: null,
    });
  });

  test("converts UAPI failures into CpanelUapiResultError", async () => {
    const transport = new CpanelUapiTransport({
      baseUrl: "https://example.com:2083",
      auth: {
        kind: "apiToken",
        username: "rafael",
        token: "secret-token",
      },
      fetch: async () =>
        jsonResponse({
          apiversion: 3,
          module: "Variables",
          func: "get_user_information",
          result: {
            status: 0,
            data: null,
            errors: ["permission denied"],
            messages: null,
            warnings: ["try again later"],
            metadata: {
              request_id: "abc123",
            },
          },
        }),
    });

    await expect(
      transport.execute({
        module: "Variables",
        func: "get_user_information",
      }),
    ).rejects.toBeInstanceOf(CpanelUapiResultError);

    await expect(
      transport.execute({
        module: "Variables",
        func: "get_user_information",
      }),
    ).rejects.toMatchObject({
      module: "Variables",
      func: "get_user_information",
      errors: ["permission denied"],
      warnings: ["try again later"],
    });
  });
});

function successEnvelopeResponse(): Response {
  return jsonResponse({
    apiversion: 3,
    module: "Variables",
    func: "get_user_information",
    result: {
      status: 1,
      data: {},
      errors: null,
      messages: null,
      warnings: null,
      metadata: null,
    },
  });
}

function jsonResponse(body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
    },
  });
}
