import type { ExecuteFunction } from "../../client/request";
import {
  bindServiceRoutes,
  type ServiceMethods,
} from "../shared/service-routes";
import { FTP_ROUTES, type FtpData } from "./ftp-types";

export interface FtpClient extends ServiceMethods<typeof FTP_ROUTES, FtpData> {}

// biome-ignore lint/suspicious/noUnsafeDeclarationMerging: Methods are bound dynamically from route specs.
export class FtpClient {
  public constructor(execute: ExecuteFunction) {
    bindServiceRoutes<FtpData, typeof FTP_ROUTES>(
      this,
      "Ftp",
      FTP_ROUTES,
      execute,
    );
  }
}
