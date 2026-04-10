import type { UapiParams, UapiPrimitive, UapiResponse } from "../types/uapi";

export type UapiRequestMethod = "GET" | "POST";

export interface ExecuteInit {
  readonly signal?: AbortSignal;
  readonly headers?: HeadersInit;
  readonly method?: UapiRequestMethod;
}

export interface ExecuteRequest extends ExecuteInit {
  readonly module: string;
  readonly func: string;
  readonly params?: UapiParams;
}

export type ExecuteFunction = <TData = unknown>(
  module: string,
  func: string,
  params?: UapiParams,
  init?: ExecuteInit,
) => Promise<UapiResponse<TData>>;

export function buildExecutePath(
  moduleName: string,
  functionName: string,
): string {
  return `/execute/${encodeURIComponent(moduleName)}/${encodeURIComponent(functionName)}`;
}

export function applyParams(url: URL, params?: UapiParams): URL {
  if (!params) {
    return url;
  }

  for (const [key, value] of Object.entries(params)) {
    if (value === null || value === undefined) {
      continue;
    }

    if (isParamArray(value)) {
      for (const entry of value) {
        url.searchParams.append(key, stringifyParamValue(entry));
      }

      continue;
    }

    url.searchParams.append(key, stringifyParamValue(value));
  }

  return url;
}

function stringifyParamValue(value: UapiPrimitive): string {
  if (typeof value === "boolean") {
    return value ? "1" : "0";
  }

  return String(value);
}

function isParamArray(
  value: UapiParams[string],
): value is readonly UapiPrimitive[] {
  return Array.isArray(value);
}
