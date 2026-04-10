# Mailbox Management

Email / Mailbox Management

## Delete selected messages in mailbox

 - [GET /Mailboxes/expunge_mailbox_messages](https://api.docs.cpanel.net/specifications/cpanel.openapi/mailbox-management/expunge_mailbox_messages.md): This function marks the selected mail messages as deleted.

## Delete selected messages in mailbox by GUID

 - [GET /Mailboxes/expunge_messages_for_mailbox_guid](https://api.docs.cpanel.net/specifications/cpanel.openapi/mailbox-management/expunge_messages_for_mailbox_guid.md): This function marks the selected mailbox's messages as deleted.

## Return cPanel account's mailbox status

 - [GET /Mailboxes/get_mailbox_status_list](https://api.docs.cpanel.net/specifications/cpanel.openapi/mailbox-management/get_mailbox_status_list.md): This function lists the account's mailbox size and globally unique identifier (GUID) by folder.

## Return if cPanel account's mailboxes use UTF-8

 - [GET /Mailboxes/has_utf8_mailbox_names](https://api.docs.cpanel.net/specifications/cpanel.openapi/mailbox-management/has_utf8_mailbox_names.md): This function determines whether a cPanel user currently uses UTF-8 character-encoded mailbox names.

## Enable or disable Webmail mailbox UTF-8 encoding

 - [GET /Mailboxes/set_utf8_mailbox_names](https://api.docs.cpanel.net/specifications/cpanel.openapi/mailbox-management/set_utf8_mailbox_names.md): This function enables or disables UTF-8-encoded mailbox names on Roundcube webmail for a cPanel user's email accounts.

