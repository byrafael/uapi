import { describe, test } from "bun:test";
import { MYSQL_ROUTES } from "../src/modules/mysql/mysql-types";
import { assertServiceRouteMappings } from "./route-mapping-helpers";

describe("MysqlClient", () => {
  test("maps all Mysql routes", async () => {
    await assertServiceRouteMappings({
      moduleName: "Mysql",
      routes: MYSQL_ROUTES,
      serviceName: "mysql",
      serviceAccessor: (client) => client.mysql,
    });
  });
});
