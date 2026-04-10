import { describe, expect, test } from "bun:test";
import { CpanelUapiClient } from "../src/client/cpanel-uapi-client";

const hasLiveConfig =
  typeof process.env.CPANEL_UAPI_BASE_URL === "string" &&
  typeof process.env.CPANEL_UAPI_USERNAME === "string" &&
  typeof process.env.CPANEL_UAPI_TOKEN === "string";

describe("live smoke", () => {
  (hasLiveConfig ? test : test.skip)(
    "calls Variables.get_session_information when credentials are available",
    async () => {
      const baseUrl = process.env.CPANEL_UAPI_BASE_URL;
      const username = process.env.CPANEL_UAPI_USERNAME;
      const token = process.env.CPANEL_UAPI_TOKEN;

      if (!baseUrl || !username || !token) {
        throw new Error("Missing live smoke environment configuration");
      }

      const client = new CpanelUapiClient({
        baseUrl,
        auth: {
          kind: "apiToken",
          username,
          token,
        },
      });

      const response = await client.execute<Record<string, unknown>>(
        "Variables",
        "get_session_information",
      );

      expect(response.apiversion).toBeGreaterThan(0);
      expect(response.module).toBe("Variables");
      expect(response.func).toBe("get_session_information");
      expect(typeof response.result.data).toBe("object");
    },
  );
});
