import { CpanelUapiClient as ImportedCpanelUapiClient } from "./client/cpanel-uapi-client";
import {
  CpanelUapiError as ImportedCpanelUapiError,
  CpanelUapiHttpError as ImportedCpanelUapiHttpError,
  CpanelUapiResultError as ImportedCpanelUapiResultError,
} from "./errors/cpanel-uapi-error";
import { DnsClient as ImportedDnsClient } from "./modules/dns/dns-client";
import { DnssecClient as ImportedDnssecClient } from "./modules/dnssec/dnssec-client";
import { DomainsClient as ImportedDomainsClient } from "./modules/domains/domains-client";
import { EmailClient as ImportedEmailClient } from "./modules/email/email-client";
import { FtpClient as ImportedFtpClient } from "./modules/ftp/ftp-client";
import { MysqlClient as ImportedMysqlClient } from "./modules/mysql/mysql-client";
import { SslClient as ImportedSslClient } from "./modules/ssl/ssl-client";

const CpanelUapiClient = ImportedCpanelUapiClient;
const CpanelUapiError = ImportedCpanelUapiError;
const CpanelUapiHttpError = ImportedCpanelUapiHttpError;
const CpanelUapiResultError = ImportedCpanelUapiResultError;
const EmailClient = ImportedEmailClient;
const DomainsClient = ImportedDomainsClient;
const FtpClient = ImportedFtpClient;
const MysqlClient = ImportedMysqlClient;
const SslClient = ImportedSslClient;
const DnsClient = ImportedDnsClient;
const DnssecClient = ImportedDnssecClient;

export type {
  ExecuteFunction,
  ExecuteInit,
  UapiRequestMethod,
} from "./client/request";
export type * from "./modules/dns/dns-types";
export type * from "./modules/dnssec/dnssec-types";
export type * from "./modules/domains/domains-types";
export type * from "./modules/email/email-types";
export type * from "./modules/ftp/ftp-types";
export type * from "./modules/mysql/mysql-types";
export type * from "./modules/ssl/ssl-types";
export type { CpanelUapiAuth } from "./types/auth";
export type { CpanelUapiClientOptions } from "./types/client";
export type {
  UapiMetadata,
  UapiParams,
  UapiResponse,
  UapiResult,
} from "./types/uapi";

export {
  CpanelUapiClient,
  CpanelUapiError,
  CpanelUapiHttpError,
  CpanelUapiResultError,
  DnsClient,
  DnssecClient,
  DomainsClient,
  EmailClient,
  FtpClient,
  MysqlClient,
  SslClient,
};
