import type {
  ServiceRequestMap,
  ServiceRouteMap,
} from "../shared/service-routes";

export type FtpData =
  | Record<string, unknown>
  | Record<string, unknown>[]
  | string
  | number
  | null;

export const FTP_ROUTES = {
  add_ftp: {
    params: {
      user: { type: "string", required: true },
      disallowdot: { type: "number" },
      domain: { type: "string" },
      homedir: { type: "string" },
      pass: { type: "string" },
      pass_hash: { type: "string" },
      quota: { type: "number" },
    },
  },
  allows_anonymous_ftp: { params: {} },
  allows_anonymous_ftp_incoming: { params: {} },
  delete_ftp: {
    params: {
      user: { type: "string", required: true },
      destroy: { type: "number" },
      domain: { type: "string" },
    },
  },
  ftp_exists: {
    params: {
      user: { type: "string", required: true },
      domain: { type: "string" },
    },
  },
  get_ftp_daemon_info: { params: {} },
  get_port: { params: {} },
  get_quota: {
    params: {
      account: { type: "string", required: true },
      domain: { type: "string" },
    },
  },
  get_welcome_message: { params: {} },
  kill_session: {
    params: {
      login: { type: "string" },
    },
  },
  list_ftp: {
    params: {
      include_acct_types: { type: "string" },
      skip_acct_types: { type: "string" },
    },
  },
  list_ftp_with_disk: {
    params: {
      include_acct_types: { type: "string" },
      skip_acct_types: { type: "string" },
    },
  },
  list_sessions: { params: {} },
  passwd: {
    params: {
      pass: { type: "string", required: true },
      user: { type: "string", required: true },
      domain: { type: "string" },
    },
  },
  server_name: { params: {} },
  set_anonymous_ftp: {
    params: {
      set: { type: "number" },
    },
  },
  set_anonymous_ftp_incoming: {
    params: {
      set: { type: "number" },
    },
  },
  set_homedir: {
    params: {
      user: { type: "string", required: true },
      domain: { type: "string" },
      homedir: { type: "string" },
    },
  },
  set_quota: {
    params: {
      user: { type: "string", required: true },
      domain: { type: "string" },
      kill: { type: "number" },
      quota: { type: "number" },
    },
  },
  set_welcome_message: {
    params: {
      message: { type: "string", required: true },
    },
  },
} as const satisfies ServiceRouteMap;

export type FtpRequestMap = ServiceRequestMap<typeof FTP_ROUTES>;
