import type { ExecuteFunction, ExecuteInit } from "../../client/request";
import type { UapiParams, UapiResponse } from "../../types/uapi";
import type {
  AccountNameRequest,
  BrowseMailboxRequest,
  CreateAutoResponderRequest,
  CreateEmailAccountRequest,
  DefaultAddressItem,
  DeleteAutoResponderRequest,
  DeleteEmailAccountRequest,
  DeleteHeldMessagesRequest,
  DispatchClientSettingsRequest,
  EmailAutoResponder,
  EmailClientSettings,
  EmailListAccountItem,
  EmailListAccountWithDiskItem,
  GetAutoResponderRequest,
  GetClientSettingsRequest,
  GetDiskUsageRequest,
  GetHeldMessageCountRequest,
  GetQuotaRequest,
  GetWebmailSettingsRequest,
  HoldOutgoingRequest,
  ImportFromCsvRequest,
  ListAccountsRequest,
  ListAccountsWithDiskRequest,
  ListAutoRespondersRequest,
  ListDefaultAddressRequest,
  ListMailDomainsRequest,
  MailDomainItem,
  ManualMxRedirectsRequest,
  ReleaseOutgoingRequest,
  SetDefaultAddressRequest,
  SetDefaultAddressResultItem,
  TerminateMailboxSessionsRequest,
  TraceDeliveryRequest,
  UnsetManualMxRedirectsRequest,
  UpdateEmailPasswordRequest,
  UpdateEmailQuotaRequest,
  VerifyPasswordRequest,
} from "./email-types";

export class EmailClient {
  readonly #execute: ExecuteFunction;

  public constructor(execute: ExecuteFunction) {
    this.#execute = execute;
  }

  public importFromCsv(
    params: ImportFromCsvRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<Record<string, unknown> | null>> {
    return this.execute("CSVImport", "doimport", params, init);
  }

  public accountName(
    params?: AccountNameRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<string | null>> {
    return this.execute("Email", "account_name", params, init);
  }

  public createAutoResponder(
    params: CreateAutoResponderRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<Record<string, unknown> | null>> {
    return this.execute("Email", "add_auto_responder", params, init);
  }

  public createAccount(
    params: CreateEmailAccountRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<string>> {
    return this.execute("Email", "add_pop", params, init);
  }

  public browseMailbox(
    params?: BrowseMailboxRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<Record<string, unknown>[]>> {
    return this.execute("Email", "browse_mailbox", params, init);
  }

  public countAutoResponders(
    init?: ExecuteInit,
  ): Promise<UapiResponse<number>> {
    return this.execute("Email", "count_auto_responders", undefined, init);
  }

  public countAccounts(init?: ExecuteInit): Promise<UapiResponse<number>> {
    return this.execute("Email", "count_pops", undefined, init);
  }

  public deleteAutoResponder(
    params: DeleteAutoResponderRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<Record<string, unknown> | null>> {
    return this.execute("Email", "delete_auto_responder", params, init);
  }

  public deleteHeldMessages(
    params: DeleteHeldMessagesRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<Record<string, unknown> | null>> {
    return this.execute("Email", "delete_held_messages", params, init);
  }

  public deleteAccount(
    params: DeleteEmailAccountRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<Record<string, unknown> | null>> {
    return this.execute("Email", "delete_pop", params, init);
  }

  public dispatchClientSettings(
    params: DispatchClientSettingsRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<Record<string, unknown> | null>> {
    return this.execute("Email", "dispatch_client_settings", params, init);
  }

  public updateQuota(
    params: UpdateEmailQuotaRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<Record<string, unknown> | null>> {
    return this.execute("Email", "edit_pop_quota", params, init);
  }

  public getAutoResponder(
    params: GetAutoResponderRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<EmailAutoResponder>> {
    return this.execute("Email", "get_auto_responder", params, init);
  }

  public getClientSettings(
    params?: GetClientSettingsRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<EmailClientSettings>> {
    return this.execute("Email", "get_client_settings", params, init);
  }

  public getDefaultQuota(init?: ExecuteInit): Promise<UapiResponse<number>> {
    return this.execute("Email", "get_default_email_quota", undefined, init);
  }

  public getDefaultQuotaMib(init?: ExecuteInit): Promise<UapiResponse<number>> {
    return this.execute(
      "Email",
      "get_default_email_quota_mib",
      undefined,
      init,
    );
  }

  public getDiskUsage(
    params: GetDiskUsageRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<number | Record<string, unknown>>> {
    return this.execute("Email", "get_disk_usage", params, init);
  }

  public getHeldMessageCount(
    params?: GetHeldMessageCountRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<number>> {
    return this.execute("Email", "get_held_message_count", params, init);
  }

  public getMainAccountDiskUsage(
    init?: ExecuteInit,
  ): Promise<UapiResponse<number | string>> {
    return this.execute(
      "Email",
      "get_main_account_disk_usage",
      undefined,
      init,
    );
  }

  public getMainAccountDiskUsageBytes(
    init?: ExecuteInit,
  ): Promise<UapiResponse<number>> {
    return this.execute(
      "Email",
      "get_main_account_disk_usage_bytes",
      undefined,
      init,
    );
  }

  public getMaxQuota(
    init?: ExecuteInit,
  ): Promise<UapiResponse<number | string>> {
    return this.execute("Email", "get_max_email_quota", undefined, init);
  }

  public getMaxQuotaMib(
    init?: ExecuteInit,
  ): Promise<UapiResponse<number | string>> {
    return this.execute("Email", "get_max_email_quota_mib", undefined, init);
  }

  public getQuota(
    params: GetQuotaRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<number | string>> {
    return this.execute("Email", "get_pop_quota", params, init);
  }

  public getWebmailSettings(
    params?: GetWebmailSettingsRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<Record<string, unknown>>> {
    return this.execute("Email", "get_webmail_settings", params, init);
  }

  public holdOutgoing(
    params: HoldOutgoingRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<Record<string, unknown> | null>> {
    return this.execute("Email", "hold_outgoing", params, init);
  }

  public listAutoResponders(
    params: ListAutoRespondersRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<Record<string, unknown>[]>> {
    return this.execute("Email", "list_auto_responders", params, init);
  }

  public listDefaultAddress(
    params: ListDefaultAddressRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<DefaultAddressItem[]>> {
    return this.execute("Email", "list_default_address", params, init);
  }

  public listMailDomains(
    params?: ListMailDomainsRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<MailDomainItem[]>> {
    return this.execute("Email", "list_mail_domains", params, init);
  }

  public listAccounts(
    params?: ListAccountsRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<EmailListAccountItem[]>> {
    return this.execute("Email", "list_pops", params, init);
  }

  public listAccountsWithDisk(
    params?: ListAccountsWithDiskRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<EmailListAccountWithDiskItem[]>> {
    return this.execute("Email", "list_pops_with_disk", params, init);
  }

  public updatePassword(
    params: UpdateEmailPasswordRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<Record<string, unknown> | null>> {
    return this.execute("Email", "passwd_pop", params, init);
  }

  public releaseOutgoing(
    params: ReleaseOutgoingRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<Record<string, unknown> | null>> {
    return this.execute("Email", "release_outgoing", params, init);
  }

  public setDefaultAddress(
    params: SetDefaultAddressRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<SetDefaultAddressResultItem[]>> {
    return this.execute("Email", "set_default_address", params, init);
  }

  public setManualMxRedirects(
    params: ManualMxRedirectsRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<Record<string, unknown> | null>> {
    return this.execute("Email", "set_manual_mx_redirects", params, init);
  }

  public terminateMailboxSessions(
    _params?: TerminateMailboxSessionsRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<Record<string, unknown> | null>> {
    return this.execute("Email", "terminate_mailbox_sessions", undefined, init);
  }

  public traceDelivery(
    params: TraceDeliveryRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<Record<string, unknown>>> {
    return this.execute("Email", "trace_delivery", params, init);
  }

  public unsetManualMxRedirects(
    params: UnsetManualMxRedirectsRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<Record<string, unknown> | null>> {
    return this.execute("Email", "unset_manual_mx_redirects", params, init);
  }

  public verifyPassword(
    params: VerifyPasswordRequest,
    init?: ExecuteInit,
  ): Promise<UapiResponse<number>> {
    return this.execute("Email", "verify_password", params, init);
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
