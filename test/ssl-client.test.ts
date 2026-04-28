import { describe, test } from "bun:test";
import { SSL_ROUTES } from "../src/modules/ssl/ssl-types";
import { assertServiceRouteMappings } from "./route-mapping-helpers";

describe("SslClient", () => {
  test("maps all SSL routes", async () => {
    await assertServiceRouteMappings({
      moduleName: "SSL",
      routes: SSL_ROUTES,
      serviceName: "ssl",
      serviceAccessor: (client) => client.ssl,
    });
  });
});
