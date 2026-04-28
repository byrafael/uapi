import type {
  ServiceRequestMap,
  ServiceRouteMap,
} from "../shared/service-routes";

export type MysqlData =
  | Record<string, unknown>
  | Record<string, unknown>[]
  | string
  | number
  | null;

export const MYSQL_ROUTES = {
  add_host: {
    params: {
      host: { type: "string", required: true },
    },
  },
  add_host_note: {
    params: {
      host: { type: "string", required: true },
      note: { type: "string", required: true },
    },
  },
  check_database: {
    params: {
      name: { type: "string", required: true },
    },
  },
  create_database: {
    params: {
      name: { type: "string", required: true },
      "prefix-size": { type: "number" },
    },
  },
  create_user: {
    params: {
      name: { type: "string", required: true },
      password: { type: "string", required: true },
      "prefix-size": { type: "number" },
    },
  },
  delete_database: {
    params: {
      name: { type: "string", required: true },
    },
  },
  delete_host: {
    params: {
      host: { type: "string", required: true },
    },
  },
  delete_user: {
    params: {
      name: { type: "string", required: true },
    },
  },
  dump_database_schema: {
    params: {
      dbname: { type: "string", required: true },
    },
  },
  get_host_notes: { params: {} },
  get_privileges_on_database: {
    params: {
      database: { type: "string", required: true },
      user: { type: "string", required: true },
    },
  },
  get_restrictions: { params: {} },
  get_server_information: { params: {} },
  list_databases: { params: {} },
  list_routines: {
    params: {
      database_user: { type: "string" },
    },
  },
  list_users: { params: {} },
  locate_server: { params: {} },
  rename_database: {
    params: {
      newname: { type: "string", required: true },
      oldname: { type: "string", required: true },
    },
  },
  rename_user: {
    params: {
      newname: { type: "string", required: true },
      oldname: { type: "string", required: true },
    },
  },
  repair_database: {
    params: {
      name: { type: "string", required: true },
    },
  },
  revoke_access_to_database: {
    params: {
      database: { type: "string", required: true },
      user: { type: "string", required: true },
    },
  },
  set_password: {
    params: {
      password: { type: "string", required: true },
      user: { type: "string", required: true },
    },
  },
  set_privileges_on_database: {
    params: {
      database: { type: "string", required: true },
      user: { type: "string", required: true },
      privileges: { type: "string" },
    },
  },
  setup_db_and_user: {
    params: {
      prefix: { type: "string" },
    },
  },
  update_privileges: { params: {} },
} as const satisfies ServiceRouteMap;

export type MysqlRequestMap = ServiceRequestMap<typeof MYSQL_ROUTES>;
