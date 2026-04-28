import { expect } from "bun:test";
import type { ServiceRouteSpec } from "../src/modules/shared/service-routes";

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
