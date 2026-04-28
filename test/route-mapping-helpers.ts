import { expect } from "bun:test";
import { CpanelUapiClient } from "../src/client/cpanel-uapi-client";
import {
  type ServiceRouteMap,
  type ServiceRouteSpec,
  snakeToCamel,
} from "../src/modules/shared/service-routes";

type Primitive = boolean | number | string;

export function buildSampleParams(
  spec: ServiceRouteSpec["params"],
): Record<string, Primitive | readonly Primitive[]> | undefined {
  if (Object.keys(spec).length === 0) {
    return undefined;
  }

  const params: Record<string, Primitive | readonly Primitive[]> = {};

  for (const [key, param] of Object.entries(spec)) {
    switch (param.type) {
      case "number":
        params[key] = 42;
        break;
      case "flag":
        params[key] = 1;
        break;
      case "array":
        params[key] = [`${key}-a`, `${key}-b`];
        break;
      case "object":
        params[key] = `${key}-json`;
        break;
      default:
        params[key] = `${key}-value`;
        break;
    }
  }

  return params;
}

export function assertRouteRequest(
  requestUrl: string | undefined,
  expectedPath: string,
  params: Record<string, Primitive | readonly Primitive[]> | undefined,
): void {
  expect(requestUrl).toBeDefined();

  const url = new URL(requestUrl ?? "https://example.invalid");
  expect(url.pathname).toBe(expectedPath);

  if (!params) {
    expect(url.search).toBe("");
    return;
  }

  for (const [key, value] of Object.entries(params)) {
    const expected = Array.isArray(value)
      ? value.map((entry) => stringify(entry))
      : [stringify(value as Primitive)];

    expect(url.searchParams.getAll(key)).toEqual(expected);
  }
}

function stringify(value: Primitive): string {
  if (typeof value === "boolean") {
    return value ? "1" : "0";
  }

  return String(value);
}

interface ServiceRouteMappingOptions {
  readonly moduleName: string;
  readonly routes: ServiceRouteMap;
  readonly serviceAccessor: (client: CpanelUapiClient) => unknown;
  readonly serviceName: string;
}

export async function assertServiceRouteMappings(
  options: ServiceRouteMappingOptions,
): Promise<void> {
  const { moduleName, routes, serviceAccessor, serviceName } = options;
  let requestMethod = "GET";
  let requestUrl: string | undefined;
  let responseFunc = "";

  const client = new CpanelUapiClient({
    baseUrl: "https://example.com:2083",
    auth: {
      kind: "apiToken",
      username: "rafael",
      token: "secret-token",
    },
    fetch: async (input, init) => {
      requestUrl = String(input);
      requestMethod = init?.method ?? "GET";

      return new Response(
        JSON.stringify({
          apiversion: 3,
          module: moduleName,
          func: responseFunc,
          result: {
            status: 1,
            data: null,
            errors: null,
            messages: null,
            warnings: null,
            metadata: null,
          },
        }),
        {
          status: 200,
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
    },
  });

  const service = serviceAccessor(client) as Record<
    string,
    (...args: readonly unknown[]) => Promise<unknown>
  >;

  for (const [func, route] of Object.entries(routes)) {
    responseFunc = func;
    const methodName = snakeToCamel(func);
    const method = service[methodName];

    expect(typeof method).toBe("function");
    if (!method) {
      throw new Error(`Missing method ${serviceName}.${methodName}`);
    }

    const hasParams = Object.keys(route.params).length > 0;
    const hasRequiredParams = Object.values(route.params).some(
      (param) => param.required === true,
    );

    const expectedMethod = route.method ?? "GET";

    if (!hasParams) {
      await method();
      expect(requestMethod).toBe(expectedMethod);
      assertRouteRequest(
        requestUrl,
        `/execute/${moduleName}/${func}`,
        undefined,
      );
      continue;
    }

    if (!hasRequiredParams) {
      // Validate optional-only call signatures also work without params.
      await method();
      expect(requestMethod).toBe(expectedMethod);
      assertRouteRequest(
        requestUrl,
        `/execute/${moduleName}/${func}`,
        undefined,
      );
    }

    const params = buildSampleParams(route.params);
    await method(params);
    expect(requestMethod).toBe(expectedMethod);
    assertRouteRequest(requestUrl, `/execute/${moduleName}/${func}`, params);
  }
}
