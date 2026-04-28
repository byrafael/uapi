import type { ExecuteFunction } from "../../client/request";
import {
  bindServiceRoutes,
  type ServiceMethods,
} from "../shared/service-routes";
import { MYSQL_ROUTES, type MysqlData } from "./mysql-types";

export interface MysqlClient
  extends ServiceMethods<typeof MYSQL_ROUTES, MysqlData> {}

// biome-ignore lint/suspicious/noUnsafeDeclarationMerging: Methods are bound dynamically from route specs.
export class MysqlClient {
  public constructor(execute: ExecuteFunction) {
    bindServiceRoutes<MysqlData, typeof MYSQL_ROUTES>(
      this,
      "Mysql",
      MYSQL_ROUTES,
      execute,
    );
  }
}
