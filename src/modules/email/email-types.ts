export type EmailUapiFlag = boolean | 0 | 1;
export type EmailQuotaValue = number | string;
export type EmailAccountValue = string;

export interface ImportFromCsvRequest {
  readonly domain: string;
  readonly id: string;
  readonly type: "email" | "fwd";
}

export interface AccountNameRequest {
  readonly account?: string;
  readonly display?: string;
}

export interface CreateAutoResponderRequest {
  readonly body: string;
  readonly domain: string;
  readonly email: string;
  readonly from: string;
  readonly interval: number;
  readonly is_html: EmailUapiFlag;
  readonly start: number;
  readonly stop: number;
  readonly subject: string;
  readonly charset?: string;
}

export type CreateEmailAccountRequest =
  | {
      readonly email: EmailAccountValue;
      readonly password: string;
      readonly password_hash?: never;
      readonly domain?: string;
      readonly quota?: EmailQuotaValue;
      readonly send_welcome_email?: EmailUapiFlag;
      readonly skip_update_db?: EmailUapiFlag;
    }
  | {
      readonly email: EmailAccountValue;
      readonly password?: never;
      readonly password_hash: string;
      readonly domain?: string;
      readonly quota?: EmailQuotaValue;
      readonly send_welcome_email?: EmailUapiFlag;
      readonly skip_update_db?: EmailUapiFlag;
    };

export interface BrowseMailboxRequest {
  readonly account?: string;
  readonly dir?: string;
  readonly showdotfiles?: EmailUapiFlag;
}

export interface DeleteAutoResponderRequest {
  readonly email: string;
}

export interface DeleteHeldMessagesRequest {
  readonly email: string;
}

export interface DeleteEmailAccountRequest {
  readonly email: EmailAccountValue;
  readonly domain?: string;
  readonly flags?: string;
  readonly skip_quota?: EmailUapiFlag;
}

export interface DispatchClientSettingsRequest {
  readonly account: EmailAccountValue;
  readonly to: string;
}

export interface UpdateEmailQuotaRequest {
  readonly domain: string;
  readonly email: string;
  readonly quota?: EmailQuotaValue;
}

export interface GetAutoResponderRequest {
  readonly email: string;
  readonly temp_charset?: string;
}

export interface GetClientSettingsRequest {
  readonly account?: string;
}

export interface GetDiskUsageRequest {
  readonly domain: string;
  readonly user: string;
}

export interface GetHeldMessageCountRequest {
  readonly email?: string;
}

export interface GetQuotaRequest {
  readonly email: string;
  readonly as_bytes?: EmailUapiFlag;
  readonly domain?: string;
}

export interface GetWebmailSettingsRequest {
  readonly account?: EmailAccountValue;
}

export interface HoldOutgoingRequest {
  readonly email: string;
}

export interface ListAutoRespondersRequest {
  readonly domain: string;
  readonly regex?: string;
}

export interface ListDefaultAddressRequest {
  readonly user: string;
  readonly domain?: string;
}

export interface ListMailDomainsRequest {
  readonly add_www?: EmailUapiFlag;
  readonly include_wildcard?: EmailUapiFlag;
  readonly return_temporary_domain?: boolean;
  readonly select?: string;
}

export interface ListAccountsRequest {
  readonly no_validate?: EmailUapiFlag;
  readonly regex?: string;
  readonly skip_main?: EmailUapiFlag;
}

export interface ListAccountsWithDiskRequest {
  readonly domain?: string;
  readonly email?: string;
  readonly get_restrictions?: EmailUapiFlag;
  readonly infinityimg?: string;
  readonly infinitylang?: EmailUapiFlag;
  readonly maxaccounts?: number;
  readonly no_disk?: EmailUapiFlag;
  readonly no_validate?: EmailUapiFlag;
  readonly regex?: string;
}

export interface UpdateEmailPasswordRequest {
  readonly email: EmailAccountValue;
  readonly password: string;
  readonly domain?: string;
}

export interface ReleaseOutgoingRequest {
  readonly email: string;
}

export interface SetDefaultAddressRequest {
  readonly fwdopt: "fwd" | "fail" | "blackhole" | "pipe";
  readonly domain?: string;
  readonly failmsgs?: string;
  readonly fwdemail?: string;
  readonly pipefwd?: string;
}

export interface ManualMxRedirectsRequest {
  readonly domain: string | readonly string[];
  readonly mx_host: string | readonly string[];
}

export type TerminateMailboxSessionsRequest = Record<string, never>;

export interface TraceDeliveryRequest {
  readonly recipient: string;
}

export interface UnsetManualMxRedirectsRequest {
  readonly domain: string | readonly string[];
}

export interface VerifyPasswordRequest {
  readonly email: string;
  readonly password: string;
}

export interface EmailAutoResponder {
  readonly body: string;
  readonly charset: string;
  readonly from: string;
  readonly interval: number;
  readonly is_html: number;
  readonly start: number;
  readonly stop: number;
  readonly subject: string;
}

export interface EmailClientSettings {
  readonly account: string;
  readonly activesync_available: number;
  readonly activesync_host?: string;
  readonly activesync_port?: number;
  readonly activesync_username?: string;
  readonly display: string;
  readonly domain: string;
  readonly from_archiving: number;
  readonly has_plaintext_authentication: number;
  readonly inbox_host: string;
  readonly inbox_insecure_port: number;
  readonly inbox_port: number;
  readonly inbox_service: "imap" | "pop";
  readonly inbox_username: string;
  readonly mail_domain: string;
  readonly smtp_host: string;
  readonly smtp_insecure_port: number;
  readonly smtp_port: number;
  readonly smtp_username: string;
  readonly [key: string]: unknown;
}

export interface EmailListAccountItem {
  readonly email: string;
  readonly login: string;
  readonly suspended_incoming: number;
  readonly suspended_login: number;
  readonly [key: string]: unknown;
}

export interface EmailListAccountWithDiskItem extends EmailListAccountItem {
  readonly _diskquota: number;
  readonly _diskused: number;
  readonly diskquota: string | number;
  readonly diskused: number;
  readonly diskusedpercent: number;
  readonly diskusedpercent20: number;
  readonly diskusedpercent_float: number;
  readonly domain: string;
  readonly has_suspended?: number;
  readonly hold_outgoing?: number;
  readonly humandiskquota: string | number;
  readonly humandiskused: string;
  readonly mtime: number;
  readonly suspended_outgoing: number;
  readonly txtdiskquota: string | number;
  readonly user: string;
}

export interface MailDomainItem {
  readonly domain: string;
  readonly select?: number;
}

export interface DefaultAddressItem {
  readonly defaultaddress: string;
  readonly domain: string;
}

export interface SetDefaultAddressResultItem {
  readonly dest: string;
  readonly domain: string;
}
