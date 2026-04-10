import { describe, expect, test } from "bun:test";
import { CpanelUapiClient } from "../src/client/cpanel-uapi-client";

describe("EmailClient", () => {
  test("maps createAccount to Email.add_pop with query params", async () => {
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
          module: "Email",
          func: "add_pop",
          result: {
            status: 1,
            data: "user+example.com",
            errors: null,
            messages: null,
            warnings: null,
            metadata: null,
          },
        });
      },
    });

    const response = await client.email.createAccount({
      email: "user",
      password: "super-secret",
      domain: "example.com",
      send_welcome_email: true,
    });

    expect(requestUrl).toBe(
      "https://example.com:2083/execute/Email/add_pop?email=user&password=super-secret&domain=example.com&send_welcome_email=1",
    );
    expect(response.result.data).toBe("user+example.com");
  });

  test("maps listAccounts to Email.list_pops", async () => {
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
          module: "Email",
          func: "list_pops",
          result: {
            status: 1,
            data: [
              {
                email: "user@example.com",
                login: "user@example.com",
                suspended_incoming: 0,
                suspended_login: 0,
              },
            ],
            errors: null,
            messages: null,
            warnings: null,
            metadata: null,
          },
        });
      },
    });

    const response = await client.email.listAccounts({
      regex: "user",
      skip_main: true,
    });

    expect(requestUrl).toBe(
      "https://example.com:2083/execute/Email/list_pops?regex=user&skip_main=1",
    );
    expect(response.result.data[0]?.email).toBe("user@example.com");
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
