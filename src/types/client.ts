import type { CpanelUapiAuth } from "./auth";

export type FetchLike = (
  input: RequestInfo | URL,
  init?: RequestInit,
) => Promise<Response>;

export interface CpanelUapiClientOptions {
  readonly baseUrl: string | URL;
  readonly auth: CpanelUapiAuth;
  readonly fetch?: FetchLike;
  readonly headers?: HeadersInit;
  readonly userAgent?: string;
}
