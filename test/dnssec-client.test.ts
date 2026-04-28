import { describe, test } from "bun:test";
import { DNSSEC_ROUTES } from "../src/modules/dnssec/dnssec-types";
import { assertServiceRouteMappings } from "./route-mapping-helpers";

describe("DnssecClient", () => {
  test("maps all DNSSEC routes", async () => {
    await assertServiceRouteMappings({
      moduleName: "DNSSEC",
      routes: DNSSEC_ROUTES,
      serviceName: "dnssec",
      serviceAccessor: (client) => client.dnssec,
    });
  });
});
