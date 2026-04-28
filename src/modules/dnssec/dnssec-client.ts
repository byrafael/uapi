import type { ExecuteFunction } from "../../client/request";
import {
  bindServiceRoutes,
  type ServiceMethods,
} from "../shared/service-routes";
import { DNSSEC_ROUTES, type DnssecData } from "./dnssec-types";

export interface DnssecClient
  extends ServiceMethods<typeof DNSSEC_ROUTES, DnssecData> {}

export class DnssecClient {
  public constructor(execute: ExecuteFunction) {
    bindServiceRoutes<DnssecData, typeof DNSSEC_ROUTES>(
      this,
      "DNSSEC",
      DNSSEC_ROUTES,
      execute,
    );
  }
}
