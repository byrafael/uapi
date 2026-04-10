# SSL Certificates

Commerce Integration / SSL Certificates

## Delete an order

 - [GET /Market/cancel_pending_ssl_certificate](https://api.docs.cpanel.net/specifications/cpanel.openapi/ssl-certificates/cancel_pending_ssl_certificate.md): This function cancels an order and removes the polling for a pending certificate.

## Return provider's SSL certificate request status

 - [GET /Market/get_certificate_status_details](https://api.docs.cpanel.net/specifications/cpanel.openapi/ssl-certificates/get_certificate_status_details.md): This function returns the status of an SSL certificate request. The returns include
actionable URLs for users to expedite the validation process, if applicable.



Because this function returns data from a dynamic source, the returns in each
object can vary.

## Return provider's pending SSL certificates

 - [GET /Market/get_pending_ssl_certificates](https://api.docs.cpanel.net/specifications/cpanel.openapi/ssl-certificates/get_pending_ssl_certificates.md): This function lists all pending SSL certificates from a cPanel Market provider for which the system currently polls.

## Return provider's DCV filename requirements

 - [GET /Market/get_provider_specific_dcv_constraints](https://api.docs.cpanel.net/specifications/cpanel.openapi/ssl-certificates/market-get_provider_specific_dcv_constraints.md): This function returns the provider's filename requirements for Domain Control Validation (DCV) checks.

## Return provider's available SSL certificates

 - [GET /Market/get_ssl_certificate_if_available](https://api.docs.cpanel.net/specifications/cpanel.openapi/ssl-certificates/get_ssl_certificate_if_available.md): This function retrieves SSL certificates when they are available from the cPanel Market provider.

## Start processing pending queue's SSL certificates

 - [GET /Market/process_ssl_pending_queue](https://api.docs.cpanel.net/specifications/cpanel.openapi/ssl-certificates/process_ssl_pending_queue.md): This function manually processes the cPanel Market's SSL certificate request pending queue.

## Request SSL certificate order

 - [GET /Market/request_ssl_certificates](https://api.docs.cpanel.net/specifications/cpanel.openapi/ssl-certificates/request_ssl_certificates.md): This function submits a request for a certificate order to the cPanel Market provider.

