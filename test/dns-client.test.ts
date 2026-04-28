import { describe, test } from "bun:test";
import { DNS_ROUTES } from "../src/modules/dns/dns-types";
import { assertServiceRouteMappings } from "./route-mapping-helpers";

describe("DnsClient", () => {
  test("maps all DNS routes", async () => {
    await assertServiceRouteMappings({
      moduleName: "DNS",
      routes: DNS_ROUTES,
      serviceName: "dns",
      serviceAccessor: (client) => client.dns,
    });
  });
});
