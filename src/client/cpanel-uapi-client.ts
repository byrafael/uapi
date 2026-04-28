import { DnsClient } from "../modules/dns/dns-client";
import { DnssecClient } from "../modules/dnssec/dnssec-client";
import { DomainsClient } from "../modules/domains/domains-client";
import { EmailClient } from "../modules/email/email-client";
import { FtpClient } from "../modules/ftp/ftp-client";
import { MysqlClient } from "../modules/mysql/mysql-client";
import { SslClient } from "../modules/ssl/ssl-client";
import type { CpanelUapiClientOptions } from "../types/client";
import type { UapiParams, UapiResponse } from "../types/uapi";
import type {
  ExecuteFunction,
  ExecuteInit,
  UapiRequestMethod,
} from "./request";
import { CpanelUapiTransport } from "./transport";

export class CpanelUapiClient {
  readonly #transport: CpanelUapiTransport;
  public readonly email: EmailClient;
  public readonly domains: DomainsClient;
  public readonly ftp: FtpClient;
  public readonly mysql: MysqlClient;
  public readonly ssl: SslClient;
  public readonly dns: DnsClient;
  public readonly dnssec: DnssecClient;

  public constructor(options: CpanelUapiClientOptions) {
    this.#transport = new CpanelUapiTransport(options);
    const execute: ExecuteFunction = (module, func, params, init) =>
      this.execute(module, func, params, init);
    this.email = new EmailClient(execute);
    this.domains = new DomainsClient(execute);
    this.ftp = new FtpClient(execute);
    this.mysql = new MysqlClient(execute);
    this.ssl = new SslClient(execute);
    this.dns = new DnsClient(execute);
    this.dnssec = new DnssecClient(execute);
  }

  public execute<TData = unknown>(
    module: string,
    func: string,
    params?: UapiParams,
    init?: ExecuteInit,
  ): Promise<UapiResponse<TData>> {
    const request = {
      module,
      func,
    } as {
      module: string;
      func: string;
      params?: UapiParams;
      signal?: AbortSignal;
      headers?: HeadersInit;
      method?: UapiRequestMethod;
    };

    if (params) {
      request.params = params;
    }

    if (init?.signal) {
      request.signal = init.signal;
    }

    if (init?.headers) {
      request.headers = init.headers;
    }

    if (init?.method) {
      request.method = init.method;
    }

    return this.#transport.execute<TData>(request);
  }
}
