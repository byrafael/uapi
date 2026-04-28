import { describe, test } from "bun:test";
import { FTP_ROUTES } from "../src/modules/ftp/ftp-types";
import { assertServiceRouteMappings } from "./route-mapping-helpers";

describe("FtpClient", () => {
  test("maps all Ftp routes", async () => {
    await assertServiceRouteMappings({
      moduleName: "Ftp",
      routes: FTP_ROUTES,
      serviceName: "ftp",
      serviceAccessor: (client) => client.ftp,
    });
  });
});
