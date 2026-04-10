import type { ExecuteFunction, ExecuteInit } from "../../client/request";
import type { UapiParams, UapiResponse } from "../../types/uapi";
import type {
  AddSubdomainRequest,
  CanCreateDomainsRequest,
  ConvertTemporaryToRegisteredRequest,
  DomainConversionResult,
  DomainDataCollection,
  DomainDataRecord,
  DomainSummary,
  GetDomainDataRequest,
  GetMainDomainBuiltinSubdomainAliasesRequest,
  GetPrimaryDomainRequest,
  IsTemporaryDomainRequest,
  ListDomainDataRequest,
  ListDomainsRequest,
  ListSslCapableDomainsRequest,
  PrimaryDomainResult,
  SslCapableDomainItem,
  VirtualHostItem,
} from "./domains-types";

export class DomainsClient {
  readonly #execute: ExecuteFunction;

  public constructor(execute: ExecuteFunction) {
    this.#execute = execute;
  }

  public addSubdomain(
    params: AddSubdomainRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<Record<string, unknown> | null>> {
    return this.execute("SubDomain", "addsubdomain", params, init);
  }

  public isTemporaryDomain(
    params: IsTemporaryDomainRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<number>> {
    return this.execute("Domain", "is_temporary_domain", params, init);
  }

  public convertTemporaryToRegistered(
    params: ConvertTemporaryToRegisteredRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<DomainConversionResult>> {
    return this.execute("Domain", "convert_temporary_to_registered", params, {
      ...init,
      method: "POST",
    });
  }

  public listDomains(
    params?: ListDomainsRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<DomainSummary>> {
    return this.execute("DomainInfo", "list_domains", params, init);
  }

  public listDomainData(
    params?: ListDomainDataRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<DomainDataCollection>> {
    return this.execute("DomainInfo", "domains_data", params, init);
  }

  public getPrimaryDomain(
    params?: GetPrimaryDomainRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<PrimaryDomainResult>> {
    return this.execute("DomainInfo", "primary_domain", params, init);
  }

  public getMainDomainBuiltinSubdomainAliases(
    params?: GetMainDomainBuiltinSubdomainAliasesRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<string[]>> {
    return this.execute(
      "DomainInfo",
      "main_domain_builtin_subdomain_aliases",
      params,
      init,
    );
  }

  public getDomainData(
    params: GetDomainDataRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<DomainDataRecord>> {
    return this.execute("DomainInfo", "single_domain_data", params, init);
  }

  public listVirtualHosts(
    init?: ExecuteInit,
  ): Promise<UapiResponse<VirtualHostItem[]>> {
    return this.#execute("WebVhosts", "list_domains", undefined, init);
  }

  public listSslCapableDomains(
    params?: ListSslCapableDomainsRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<SslCapableDomainItem[]>> {
    return this.execute("WebVhosts", "list_ssl_capable_domains", params, init);
  }

  public canCreateDomains(
    _params?: CanCreateDomainsRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<number>> {
    return this.#execute("Sitejet", "can_create_domains", undefined, init);
  }

  private execute<TData>(
    module: string,
    func: string,
    params: object | undefined,
    init?: ExecuteInit,
  ): Promise<UapiResponse<TData>> {
    return this.#execute<TData>(
      module,
      func,
      params as UapiParams | undefined,
      init,
    );
  }
}
