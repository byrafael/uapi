# cPanel UAPI local map

Generated: 2026-04-10T00:45:56.628Z

## Scope

- Source seed: https://api.docs.cpanel.net/cpanel/introduction
- Markdown seed list: https://api.docs.cpanel.net/llms.txt
- OpenAPI source: https://api.docs.cpanel.net/_spec/specifications/cpanel.openapi.yaml
- Sitemap source: https://api.docs.cpanel.net/sitemap.xml

## Counts

- Total pages: 731
- Guides: 6
- Reference roots: 1
- Reference sections: 106
- Operations: 618

## Files

- `mirror/`: Markdown mirror of the crawled UAPI docs.
- `source/llms.txt`: Upstream `llms.txt` snapshot used for seeds.
- `source/sitemap.xml`: Upstream sitemap snapshot used for full coverage.
- `source/cpanel.openapi.yaml`: Upstream OpenAPI YAML snapshot.
- `map.json`: Machine-readable index with metadata and link graph.

## Guide pages

- Custom UAPI Modules: `mirror/cpanel/custom.md`
- UAPI Filters: `mirror/cpanel/filters.md`
- Introduction to UAPI: `mirror/cpanel/introduction.md`
- UAPI Pagination: `mirror/cpanel/paginate.md`
- UAPI Sorting: `mirror/cpanel/sorting.md`
- API Tokens in cPanel: `mirror/cpanel/tokens.md`

## Reference overview

- cPanel UAPI: `mirror/specifications/cpanel.openapi.md`
- Account Enhancements: `mirror/specifications/cpanel.openapi/account-enhancements.md`
- Account Information: `mirror/specifications/cpanel.openapi/account-information.md`
- Account Management: `mirror/specifications/cpanel.openapi/account-management.md`
- Antivirus Protection (ClamAV): `mirror/specifications/cpanel.openapi/antivirus-protection-(clamav).md`
- API Token Management: `mirror/specifications/cpanel.openapi/api-token-management.md`
- Application Information: `mirror/specifications/cpanel.openapi/application-information.md`
- Application Manager: `mirror/specifications/cpanel.openapi/application-manager.md`
- Auto-generated SSL Certificates: `mirror/specifications/cpanel.openapi/auto-generated-ssl-certificates.md`
- Backup: `mirror/specifications/cpanel.openapi/backup.md`
- Bandwidth: `mirror/specifications/cpanel.openapi/bandwidth.md`
- Batch: `mirror/specifications/cpanel.openapi/batch.md`
- Block IP: `mirror/specifications/cpanel.openapi/block-ip.md`
- Brand Management: `mirror/specifications/cpanel.openapi/brand-management.md`
- Browser Cache Management: `mirror/specifications/cpanel.openapi/browser-cache-management.md`
- Calendar and Contacts (DAV): `mirror/specifications/cpanel.openapi/calendar-and-contacts-(dav).md`
- Calendar and Contacts Server: `mirror/specifications/cpanel.openapi/calendar-and-contacts-server.md`
- Contact Information: `mirror/specifications/cpanel.openapi/contact-information.md`
- cPanel Account SSL Management: `mirror/specifications/cpanel.openapi/cpanel-account-ssl-management.md`
- cPanel Addons (cPAddons): `mirror/specifications/cpanel.openapi/cpanel-addons-(cpaddons).md`
- cPanel Features: `mirror/specifications/cpanel.openapi/cpanel-features.md`
- cPanel Server Information: `mirror/specifications/cpanel.openapi/cpanel-server-information.md`
- Database Information: `mirror/specifications/cpanel.openapi/database-information.md`
- Database Management: `mirror/specifications/cpanel.openapi/database-management.md`
- Deployment Settings: `mirror/specifications/cpanel.openapi/deployment-settings.md`

## Sample operations

- GET /AccountEnhancements/has_enhancement: `mirror/specifications/cpanel.openapi/account-enhancements/accountenhancements-has-enhancement.md`
- GET /AccountEnhancements/list: `mirror/specifications/cpanel.openapi/account-enhancements/accountenhancements-list.md`
- GET /Resellers/list_accounts: `mirror/specifications/cpanel.openapi/account-information/list_accounts.md`
- GET /Variables/get_user_information: `mirror/specifications/cpanel.openapi/account-information/variables-get_user_information.md`
- GET /UserManager/change_password: `mirror/specifications/cpanel.openapi/account-management/change_password.md`
- GET /Leika/leika_get_config: `mirror/specifications/cpanel.openapi/account-management/leika_get_config.md`
- GET /Users/change_password: `mirror/specifications/cpanel.openapi/account-management/users_change_password.md`
- GET /ClamScanner/check_disinfection_status: `mirror/specifications/cpanel.openapi/antivirus-protection-(clamav)/clamscanner::check_disinfection_status.md`
- GET /ClamScanner/get_scan_paths: `mirror/specifications/cpanel.openapi/antivirus-protection-(clamav)/clamscanner::get_scan_paths.md`
- GET /ClamScanner/get_scan_status: `mirror/specifications/cpanel.openapi/antivirus-protection-(clamav)/clamscanner::get_scan_status.md`

## Regenerate

```bash
bun run docs:map:uapi
```
