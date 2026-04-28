import type {
  ExecuteFunction,
  ExecuteInit,
  UapiRequestMethod,
} from "../../client/request";
import type { UapiParams, UapiResponse } from "../../types/uapi";

export type ServiceParamKind =
  | "string"
  | "number"
  | "array"
  | "flag"
  | "object";

export interface ServiceParamSpec {
  readonly type: ServiceParamKind;
  readonly required?: true;
}

export interface ServiceRouteSpec {
  readonly method?: UapiRequestMethod;
  readonly params: Readonly<Record<string, ServiceParamSpec>>;
}

export type ServiceRouteMap = Readonly<Record<string, ServiceRouteSpec>>;

type PrimitiveArray = readonly (string | number | boolean)[];

type Expand<TValue> = TValue extends infer TObject
  ? { [TKey in keyof TObject]: TObject[TKey] }
  : never;

export type SnakeToCamel<TValue extends string> =
  TValue extends `${infer Head}_${infer Tail}`
    ? `${Head}${Capitalize<SnakeToCamel<Tail>>}`
    : TValue;

type RequiredParamKeys<
  TParams extends Readonly<Record<string, ServiceParamSpec>>,
> = {
  [TKey in keyof TParams]-?: TParams[TKey]["required"] extends true
    ? TKey
    : never;
}[keyof TParams];

type OptionalParamKeys<
  TParams extends Readonly<Record<string, ServiceParamSpec>>,
> = Exclude<keyof TParams, RequiredParamKeys<TParams>>;

type ParamValue<TKind extends ServiceParamKind> = TKind extends "string"
  ? string
  : TKind extends "number"
    ? number
    : TKind extends "flag"
      ? boolean | 0 | 1
      : TKind extends "array"
        ? PrimitiveArray
        : string;

export type ParamsFromSpec<
  TParams extends Readonly<Record<string, ServiceParamSpec>>,
> = keyof TParams extends never
  ? Record<string, never>
  : Expand<
      {
        readonly [TKey in RequiredParamKeys<TParams>]: ParamValue<
          TParams[TKey]["type"]
        >;
      } & {
        readonly [TKey in OptionalParamKeys<TParams>]?: ParamValue<
          TParams[TKey]["type"]
        >;
      }
    >;

type MethodForRoute<
  TSpec extends ServiceRouteSpec,
  TData,
> = keyof TSpec["params"] extends never
  ? (init?: ExecuteInit) => Promise<UapiResponse<TData>>
  : RequiredParamKeys<TSpec["params"]> extends never
    ? (
        params?: ParamsFromSpec<TSpec["params"]>,
        init?: ExecuteInit,
      ) => Promise<UapiResponse<TData>>
    : (
        params: ParamsFromSpec<TSpec["params"]>,
        init?: ExecuteInit,
      ) => Promise<UapiResponse<TData>>;

export type ServiceMethods<TRoutes extends ServiceRouteMap, TData> = {
  [TFunc in keyof TRoutes as SnakeToCamel<TFunc & string>]: MethodForRoute<
    TRoutes[TFunc],
    TData
  >;
};

export type ServiceRequestMap<TRoutes extends ServiceRouteMap> = {
  [TFunc in keyof TRoutes as SnakeToCamel<TFunc & string>]: ParamsFromSpec<
    TRoutes[TFunc]["params"]
  >;
};

export function snakeToCamel(value: string): string {
  return value.replace(/_([a-z])/gu, (_substring, letter: string) =>
    letter.toUpperCase(),
  );
}

function isExecuteInit(value: unknown): value is ExecuteInit {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as {
    readonly headers?: unknown;
    readonly method?: unknown;
    readonly signal?: unknown;
  };

  return (
    "headers" in candidate || "method" in candidate || "signal" in candidate
  );
}

export function bindServiceRoutes<TData, TRoutes extends ServiceRouteMap>(
  target: object,
  moduleName: string,
  routes: TRoutes,
  execute: ExecuteFunction,
): void {
  const writableTarget = target as Record<string, unknown>;

  for (const [func, route] of Object.entries(routes)) {
    const methodName = snakeToCamel(func);
    const hasParams = Object.keys(route.params).length > 0;

    if (!hasParams) {
      writableTarget[methodName] = (init?: ExecuteInit) => {
        return execute<TData>(
          moduleName,
          func,
          undefined,
          withMethod(route, init),
        );
      };
      continue;
    }

    writableTarget[methodName] = (
      paramsOrInit?: ExecuteInit | UapiParams,
      init?: ExecuteInit,
    ) => {
      const params = isExecuteInit(paramsOrInit)
        ? undefined
        : (paramsOrInit as UapiParams | undefined);
      const resolvedInit = isExecuteInit(paramsOrInit) ? paramsOrInit : init;

      return execute<TData>(
        moduleName,
        func,
        params,
        withMethod(route, resolvedInit),
      );
    };
  }
}

function withMethod(
  route: ServiceRouteSpec,
  init: ExecuteInit | undefined,
): ExecuteInit | undefined {
  if (!route.method || route.method === "GET") {
    return init;
  }

  return {
    ...init,
    method: route.method,
  };
}
