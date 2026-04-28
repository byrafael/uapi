import type { ExecuteFunction } from "../../client/request";
import {
  bindServiceRoutes,
  type ServiceMethods,
} from "../shared/service-routes";
import { SSL_ROUTES, type SslData } from "./ssl-types";

export interface SslClient extends ServiceMethods<typeof SSL_ROUTES, SslData> {}

// biome-ignore lint/suspicious/noUnsafeDeclarationMerging: Methods are bound dynamically from route specs.
export class SslClient {
  public constructor(execute: ExecuteFunction) {
    bindServiceRoutes<SslData, typeof SSL_ROUTES>(
      this,
      "SSL",
      SSL_ROUTES,
      execute,
    );
  }
}
