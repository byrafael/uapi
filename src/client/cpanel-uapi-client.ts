import { DomainsClient } from "../modules/domains/domains-client";
import { EmailClient } from "../modules/email/email-client";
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

  public constructor(options: CpanelUapiClientOptions) {
    this.#transport = new CpanelUapiTransport(options);
    const execute: ExecuteFunction = (module, func, params, init) =>
      this.execute(module, func, params, init);
    this.email = new EmailClient(execute);
    this.domains = new DomainsClient(execute);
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
