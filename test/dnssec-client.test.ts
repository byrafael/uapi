import { describe, expect, test } from "bun:test";
import { CpanelUapiClient } from "../src/client/cpanel-uapi-client";
import { DNSSEC_ROUTES } from "../src/modules/dnssec/dnssec-types";
import { snakeToCamel } from "../src/modules/shared/service-routes";
import { assertRouteRequest, buildSampleParams } from "./route-mapping-helpers";

describe("DnssecClient", () => {
  test("maps all DNSSEC routes", async () => {
    let requestMethod = "GET";
    let requestUrl: string | undefined;
    let responseFunc = "";

    const client = new CpanelUapiClient({
      baseUrl: "https://example.com:2083",
      auth: {
        kind: "apiToken",
        username: "rafael",
        token: "secret-token",
      },
      fetch: async (input, init) => {
        requestUrl = String(input);
        requestMethod = init?.method ?? "GET";

        return jsonResponse({
          apiversion: 3,
          module: "DNSSEC",
          func: responseFunc,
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

    for (const [func, route] of Object.entries(DNSSEC_ROUTES)) {
      responseFunc = func;
      const methodName = snakeToCamel(func);
      const method = (
        client.dnssec as unknown as Record<
          string,
          (...args: readonly unknown[]) => Promise<unknown>
        >
      )[methodName];

      expect(typeof method).toBe("function");
      if (!method) {
        throw new Error(`Missing method dnssec.${methodName}`);
      }

      const params = buildSampleParams(route.params);
      if (params) {
        await method(params);
      } else {
        await method();
      }

      const expectedMethod =
        (route as { readonly method?: string }).method ?? "GET";
      expect(requestMethod).toBe(expectedMethod);
      assertRouteRequest(requestUrl, `/execute/DNSSEC/${func}`, params);
    }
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
