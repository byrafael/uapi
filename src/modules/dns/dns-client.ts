import type { ExecuteFunction } from "../../client/request";
import {
  bindServiceRoutes,
  type ServiceMethods,
} from "../shared/service-routes";
import { DNS_ROUTES, type DnsData } from "./dns-types";

export interface DnsClient extends ServiceMethods<typeof DNS_ROUTES, DnsData> {}

// biome-ignore lint/suspicious/noUnsafeDeclarationMerging: Methods are bound dynamically from route specs.
export class DnsClient {
  public constructor(execute: ExecuteFunction) {
    bindServiceRoutes<DnsData, typeof DNS_ROUTES>(
      this,
      "DNS",
      DNS_ROUTES,
      execute,
    );
  }
}
