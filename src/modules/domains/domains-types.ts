export type DomainsUapiFlag = boolean | 0 | 1;

export interface AddSubdomainRequest {
  readonly domain: string;
  readonly rootdomain: string;
  readonly canoff?: DomainsUapiFlag;
  readonly dir?: string;
  readonly disallowdot?: DomainsUapiFlag;
}

export interface IsTemporaryDomainRequest {
  readonly domain: string;
}

export interface ConvertTemporaryToRegisteredRequest {
  readonly domain: string;
  readonly registered: string;
  readonly docroot?: string;
}

export interface ListDomainsRequest {
  readonly hide_temporary_domains?: DomainsUapiFlag;
}

export interface ListDomainDataRequest {
  readonly format?: "hash" | "list";
  readonly hide_temporary_domains?: DomainsUapiFlag;
  readonly return_https_redirects_status?: DomainsUapiFlag;
}

export interface GetPrimaryDomainRequest {
  readonly hide_temporary_domains?: DomainsUapiFlag;
}

export interface GetMainDomainBuiltinSubdomainAliasesRequest {
  readonly hide_temporary_domains?: DomainsUapiFlag;
}

export interface GetDomainDataRequest {
  readonly domain: string;
  readonly hide_temporary_domains?: DomainsUapiFlag;
  readonly return_https_redirect_status?: DomainsUapiFlag;
}

export interface ListSslCapableDomainsRequest {
  readonly hide_temporary_domains?: DomainsUapiFlag;
}

export type CanCreateDomainsRequest = Record<string, never>;

export interface DomainSummary {
  readonly addon_domains: string[];
  readonly main_domain: string | null;
  readonly parked_domains: string[];
  readonly sub_domains: string[];
  readonly is_temporary: Record<string, unknown>;
}

export interface DomainDataRecord {
  readonly domain?: string;
  readonly documentroot?: string;
  readonly type?:
    | "addon_domain"
    | "sub_domain"
    | "main_domain"
    | "parked_domain";
  readonly is_temporary?: number;
  readonly [key: string]: unknown;
}

export type DomainDataCollection = DomainDataRecord[] | Record<string, unknown>;

export interface PrimaryDomainResult {
  readonly primary_domain: string | null;
}

export interface VirtualHostItem {
  readonly domain: string;
  readonly proxy_subdomains: null | string[];
  readonly vhost_is_ssl: number;
  readonly vhost_name: string;
}

export interface SslCapableDomainItem {
  readonly domain: string;
  readonly is_proxy: number;
  readonly vhost_name: string;
}

export interface DomainConversionResult {
  readonly message: string;
}
