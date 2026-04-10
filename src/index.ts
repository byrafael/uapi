import { CpanelUapiClient as ImportedCpanelUapiClient } from "./client/cpanel-uapi-client";
import {
  CpanelUapiError as ImportedCpanelUapiError,
  CpanelUapiHttpError as ImportedCpanelUapiHttpError,
  CpanelUapiResultError as ImportedCpanelUapiResultError,
} from "./errors/cpanel-uapi-error";
import { DomainsClient as ImportedDomainsClient } from "./modules/domains/domains-client";
import { EmailClient as ImportedEmailClient } from "./modules/email/email-client";

const CpanelUapiClient = ImportedCpanelUapiClient;
const CpanelUapiError = ImportedCpanelUapiError;
const CpanelUapiHttpError = ImportedCpanelUapiHttpError;
const CpanelUapiResultError = ImportedCpanelUapiResultError;
const EmailClient = ImportedEmailClient;
const DomainsClient = ImportedDomainsClient;

export type {
  ExecuteFunction,
  ExecuteInit,
  UapiRequestMethod,
} from "./client/request";
export type * from "./modules/domains/domains-types";
export type * from "./modules/email/email-types";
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
  DomainsClient,
  EmailClient,
};
