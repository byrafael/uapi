export type UapiPrimitive = string | number | boolean;

export type UapiParams = Record<
  string,
  UapiPrimitive | null | undefined | readonly UapiPrimitive[]
>;

export type UapiMetadata = Record<string, unknown>;

export interface UapiResult<TData> {
  readonly status: 1;
  readonly data: TData;
  readonly errors: null | string[];
  readonly messages: null | string[];
  readonly warnings: null | string[];
  readonly metadata: null | UapiMetadata;
}

export interface UapiResponse<TData> {
  readonly apiversion: number;
  readonly module: string;
  readonly func: string;
  readonly result: UapiResult<TData>;
}

export interface UapiFailureResult {
  readonly status: number;
  readonly data: unknown;
  readonly errors: null | string[];
  readonly messages: null | string[];
  readonly warnings: null | string[];
  readonly metadata: null | UapiMetadata;
}

export interface UapiFailureResponse {
  readonly apiversion: number;
  readonly module: string;
  readonly func: string;
  readonly result: UapiFailureResult;
}
