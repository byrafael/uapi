import type {
  ServiceRequestMap,
  ServiceRouteMap,
} from "../shared/service-routes";

export type SslData =
  | Record<string, unknown>
  | Record<string, unknown>[]
  | string
  | number
  | null;

export const SSL_ROUTES = {
  add_autossl_excluded_domains: {
    params: {
      domains: { type: "string", required: true },
    },
  },
  can_ssl_redirect: { params: {} },
  check_shared_cert: { params: {} },
  delete_cert: {
    params: {
      friendly_name: { type: "string" },
      id: { type: "string" },
    },
  },
  delete_csr: {
    params: {
      friendly_name: { type: "string" },
      id: { type: "string" },
    },
  },
  delete_key: {
    params: {
      friendly_name: { type: "string" },
      id: { type: "string" },
    },
  },
  delete_ssl: {
    params: {
      domain: { type: "string", required: true },
    },
  },
  disable_mail_sni: {
    params: {
      domains: { type: "string", required: true },
    },
  },
  enable_mail_sni: {
    params: {
      domains: { type: "string", required: true },
    },
  },
  fetch_best_for_domain: {
    params: {
      domain: { type: "string", required: true },
    },
  },
  fetch_cert_info: {
    params: {
      friendly_name: { type: "string", required: true },
      id: { type: "string", required: true },
    },
  },
  fetch_certificates_for_fqdns: {
    params: {
      domains: { type: "string", required: true },
    },
  },
  fetch_key_and_cabundle_for_certificate: {
    method: "POST",
    params: {
      certificate: { type: "string", required: true },
    },
  },
  find_certificates_for_key: {
    params: {
      friendly_name: { type: "string" },
      id: { type: "string" },
    },
  },
  find_csrs_for_key: {
    params: {
      friendly_name: { type: "string" },
      id: { type: "string" },
    },
  },
  generate_cert: {
    params: {
      countryName: { type: "string", required: true },
      domains: { type: "string", required: true },
      key_id: { type: "string", required: true },
      localityName: { type: "string", required: true },
      organizationName: { type: "string", required: true },
      stateOrProvinceName: { type: "string", required: true },
      emailAddress: { type: "string" },
      friendly_name: { type: "string" },
      organizationalUnitName: { type: "string" },
    },
  },
  generate_csr: {
    params: {
      countryName: { type: "string", required: true },
      domains: { type: "string", required: true },
      key_id: { type: "string", required: true },
      localityName: { type: "string", required: true },
      organizationName: { type: "string", required: true },
      stateOrProvinceName: { type: "string", required: true },
      emailAddress: { type: "string" },
      friendly_name: { type: "string" },
      organizationalUnitName: { type: "string" },
    },
  },
  generate_key: {
    params: {
      friendly_name: { type: "string" },
      keysize: { type: "number" },
      keytype: { type: "string" },
    },
  },
  get_autossl_excluded_domains: { params: {} },
  get_autossl_problems: { params: {} },
  get_cabundle: {
    params: {
      cert: { type: "string", required: true },
    },
  },
  get_cn_name: {
    params: {
      domain: { type: "string", required: true },
      service: { type: "string", required: true },
      add_mail_subdomain: { type: "number" },
    },
  },
  install_ssl: {
    params: {
      cert: { type: "string", required: true },
      domain: { type: "string", required: true },
      key: { type: "string", required: true },
      cabundle: { type: "string" },
    },
  },
  installed_host: {
    params: {
      domain: { type: "string" },
      verify_certificate: { type: "number" },
    },
  },
  installed_hosts: { params: {} },
  is_autossl_check_in_progress: { params: {} },
  is_mail_sni_supported: { params: {} },
  is_sni_supported: { params: {} },
  list_certs: { params: {} },
  list_csrs: { params: {} },
  list_keys: { params: {} },
  list_ssl_items: {
    params: {
      domains: { type: "string" },
      item: { type: "string" },
    },
  },
  mail_sni_status: {
    params: {
      domain: { type: "string", required: true },
    },
  },
  rebuild_mail_sni_config: {
    params: {
      reload_dovecot: { type: "number" },
    },
  },
  rebuildssldb: { params: {} },
  remove_autossl_excluded_domains: {
    params: {
      domains: { type: "string", required: true },
    },
  },
  set_autossl_excluded_domains: {
    params: {
      domains: { type: "string" },
    },
  },
  set_cert_friendly_name: {
    params: {
      friendly_name: { type: "string", required: true },
      new_friendly_name: { type: "string", required: true },
    },
  },
  set_csr_friendly_name: {
    params: {
      friendly_name: { type: "string", required: true },
      id: { type: "string", required: true },
      new_friendly_name: { type: "string", required: true },
    },
  },
  set_default_key_type: {
    params: {
      type: { type: "string", required: true },
    },
  },
  set_key_friendly_name: {
    params: {
      friendly_name: { type: "string", required: true },
      id: { type: "string", required: true },
      new_friendly_name: { type: "string", required: true },
    },
  },
  set_primary_ssl: {
    params: {
      servername: { type: "string", required: true },
    },
  },
  show_cert: {
    params: {
      friendly_name: { type: "string" },
      id: { type: "string" },
    },
  },
  show_csr: {
    params: {
      friendly_name: { type: "string" },
      id: { type: "string" },
    },
  },
  show_key: {
    params: {
      friendly_name: { type: "string" },
      id: { type: "string" },
    },
  },
  start_autossl_check: { params: {} },
  toggle_ssl_redirect_for_domains: {
    params: {
      domains: { type: "string", required: true },
      state: { type: "number", required: true },
    },
  },
  upload_cert: {
    method: "POST",
    params: {
      crt: { type: "string", required: true },
      friendly_name: { type: "string" },
    },
  },
  upload_key: {
    method: "POST",
    params: {
      key: { type: "string", required: true },
      friendly_name: { type: "string" },
    },
  },
} as const satisfies ServiceRouteMap;

export type SslRequestMap = ServiceRequestMap<typeof SSL_ROUTES>;
