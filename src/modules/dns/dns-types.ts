import type {
  ServiceRequestMap,
  ServiceRouteMap,
} from "../shared/service-routes";

export type DnsData =
  | Record<string, unknown>
  | Record<string, unknown>[]
  | string
  | number
  | null;

export const DNS_ROUTES = {
  ensure_domains_reside_only_locally: {
    params: {
      domain: { type: "string", required: true },
    },
  },
  has_local_authority: {
    params: {
      domain: { type: "string", required: true },
    },
  },
  is_alias_available: { params: {} },
  is_https_available: { params: {} },
  is_svcb_available: { params: {} },
  lookup: {
    params: {
      domain: { type: "string", required: true },
    },
  },
  mass_edit_zone: {
    params: {
      serial: { type: "number", required: true },
      zone: { type: "string", required: true },
      add: { type: "array" },
      edit: { type: "array" },
      remove: { type: "array" },
    },
  },
  parse_zone: {
    params: {
      zone: { type: "string", required: true },
    },
  },
  swap_ip_in_zones: {
    params: {
      dest_ip: { type: "string", required: true },
      domain: { type: "string", required: true },
      ftp_ip: { type: "string" },
      source_ip: { type: "string" },
    },
  },
} as const satisfies ServiceRouteMap;

export type DnsRequestMap = ServiceRequestMap<typeof DNS_ROUTES>;
