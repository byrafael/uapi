import type {
  ServiceRequestMap,
  ServiceRouteMap,
} from "../shared/service-routes";

export type DnssecData =
  | Record<string, unknown>
  | Record<string, unknown>[]
  | string
  | number
  | null;

export const DNSSEC_ROUTES = {
  activate_zone_key: {
    params: {
      domain: { type: "string", required: true },
      key_id: { type: "number", required: true },
    },
  },
  add_zone_key: {
    params: {
      algo_num: { type: "number", required: true },
      domain: { type: "string", required: true },
      key_type: { type: "string", required: true },
      active: { type: "number" },
      key_size: { type: "number" },
    },
  },
  deactivate_zone_key: {
    params: {
      domain: { type: "string", required: true },
      key_id: { type: "number", required: true },
    },
  },
  disable_dnssec: {
    params: {
      domain: { type: "string", required: true },
    },
  },
  enable_dnssec: {
    params: {
      domain: { type: "string", required: true },
      active: { type: "number" },
      algo_num: { type: "number" },
      key_setup: { type: "string" },
      nsec3_iterations: { type: "number" },
      nsec3_narrow: { type: "number" },
      nsec3_opt_out: { type: "number" },
      nsec3_salt: { type: "string" },
      use_nsec3: { type: "number" },
    },
  },
  export_zone_dnskey: {
    params: {
      domain: { type: "string", required: true },
      key_id: { type: "number", required: true },
    },
  },
  export_zone_key: {
    params: {
      domain: { type: "string", required: true },
      key_id: { type: "number", required: true },
    },
  },
  fetch_ds_records: {
    params: {
      domain: { type: "string", required: true },
    },
  },
  import_zone_key: {
    params: {
      domain: { type: "string", required: true },
      key_data: { type: "string", required: true },
      key_type: { type: "string", required: true },
    },
  },
  remove_zone_key: {
    params: {
      domain: { type: "string", required: true },
      key_id: { type: "number", required: true },
    },
  },
  set_nsec3: {
    params: {
      domain: { type: "string", required: true },
      nsec3_iterations: { type: "number", required: true },
      nsec3_narrow: { type: "number", required: true },
      nsec3_opt_out: { type: "number", required: true },
      nsec3_salt: { type: "string", required: true },
    },
  },
  unset_nsec3: {
    params: {
      domain: { type: "string", required: true },
    },
  },
} as const satisfies ServiceRouteMap;

export type DnssecRequestMap = ServiceRequestMap<typeof DNSSEC_ROUTES>;
