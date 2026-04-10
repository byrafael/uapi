# WordPress Manager Backups

Optional Applications / WordPress Manager Backups

## Return all WordPress sites' backup status

 - [GET /WordPressBackup/any_running](https://api.docs.cpanel.net/specifications/cpanel.openapi/wordpress-manager-backups/any_running.md): This function checks for any active WordPress® site backups on the cPanel account.



You  install the WordPress Manager cPanel plugin to access this API function.

## Stop WordPress site backup

 - [GET /WordPressBackup/cancel](https://api.docs.cpanel.net/specifications/cpanel.openapi/wordpress-manager-backups/cancel.md): This function cancels a WordPress® site backup.



  You  install the WordPress Manager cPanel plugin to access this API function.

## Delete WordPress backup temporary files

 - [GET /WordPressBackup/cleanup](https://api.docs.cpanel.net/specifications/cpanel.openapi/wordpress-manager-backups/cleanup.md): This function releases any system resources from a previous WordPress® site backup.



You  install the WordPress Manager cPanel plugin to access this API function.

## Return WordPress site backups

 - [GET /WordPressBackup/get_available_backups](https://api.docs.cpanel.net/specifications/cpanel.openapi/wordpress-manager-backups/get_available_backups.md): This function retrieves a list of available WordPress® site backups of a single site.



You  install the WordPress Manager cPanel plugin to access this API function.

## Return WordPress site backup status

 - [GET /WordPressBackup/is_running](https://api.docs.cpanel.net/specifications/cpanel.openapi/wordpress-manager-backups/is_running.md): This function checks for an active WordPress® site backup.



You  install the WordPress Manager cPanel plugin to access this API function.

## Backup WordPress site

 - [GET /WordPressBackup/start](https://api.docs.cpanel.net/specifications/cpanel.openapi/wordpress-manager-backups/start.md): This function starts a single WordPress® site backup.



You  install the WordPress Manager cPanel plugin to access this API function.

## Return WordPress site restore status

 - [GET /WordPressRestore/any_running](https://api.docs.cpanel.net/specifications/cpanel.openapi/wordpress-manager-backups/wordpressrestore::any_running.md): This function returns whether a WordPress® site backup restoration is in progress.



* You  install the WordPress Manager cPanel plugin to access this API function.
* The output of this function changes, depending on the state of the backup restoration.

## Delete restored WordPress site's temporary files

 - [GET /WordPressRestore/cleanup](https://api.docs.cpanel.net/specifications/cpanel.openapi/wordpress-manager-backups/wordpressrestore-cleanup.md): This function cleans up any temporary system resources after a WordPress® site backup restoration.



You  install the WordPress Manager cPanel plugin to access this API function.

## Restore WordPress site

 - [GET /WordPressRestore/start](https://api.docs.cpanel.net/specifications/cpanel.openapi/wordpress-manager-backups/wordpressrestore-start.md): This function starts a single WordPress® site backup restoration.



You  install the WordPress Manager cPanel plugin to access this API function.

