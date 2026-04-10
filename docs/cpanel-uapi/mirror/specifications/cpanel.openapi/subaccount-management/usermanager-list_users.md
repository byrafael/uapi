# Return cPanel account's Subaccounts

This function lists the cPanel account's Subaccounts.

Endpoint: GET /UserManager/list_users
Version: 11.136.0.0
Security: BasicAuth

## Query parameters:

  - `flat` (integer)
    Whether to return Subaccounts with the same name under the merge_candidates array.
*  - Do  return.
*  - Return.
    Enum: 0, 1

## Response 200 fields (application/json):

  - `apiversion` (integer)
    The version of the API.
    Example: 3

  - `func` (string)
    The name of the method called.
    Example: "list_users"

  - `module` (string)
    The name of the module called.
    Example: "UserManager"

  - `result` (object)

  - `result.data` (array)

  - `result.data.alternate_email` (string)
    An alternate email address for the subaccount's user.
    Example: "user@example.com"

  - `result.data.avatar_url` (string)
    The user's subaccount profile photo.
    Example: "https://img.example.com/avatars/example.jpg"

  - `result.data.can_delete` (integer)
    Whether the cPanel account user can delete the subaccount.
*  - Can delete.
*  -  delete.
    Enum: 0, 1

  - `result.data.can_set_password` (integer)
    Whether the cPanel account user can change the subaccount's password.
*  - Can change.
*  -  change.



  The function returns a  value for subaccounts that inherit their password from the cPanel account.
    Enum: 0, 1

  - `result.data.can_set_quota` (integer)
    Whether the cPanel account user can change the subaccount's disk usage quota.
*  - Can change.
*  -  change.
    Enum: 0, 1

  - `result.data.dismissed` (integer)
    Whether the cPanel account user dismissed the merge prompt for the service account.
*  - Dismissed.
*  - Did  dismiss.



  service accounts return this value.
    Enum: 0, 1

  - `result.data.dismissed_merge_candidates` (array)
    An array of objects containing information about service candidates that the system dismissed from merges.
    Example: []

  - `result.data.domain` (string)
    The subaccount user's associated domain.
    Example: "example.com"

  - `result.data.full_username` (string)
    The subaccount's username and domain name.
    Example: "user@example.com"

  - `result.data.guid` (string)
    The subaccount unique identifier.
    Example: "N4641:EXAMPLE.COM:564CC8A7:A82EA007D8348AC631C0170F9418EC1DEB0D164CC5A722A87C55EF5DD2AD98D4"

  - `result.data.has_expired_invite` (integer)
    Whether an expired account login invitation exists.
*  - Expired account invitation exists.
*  - Expired account invitation does  exist.
    Enum: 0, 1

  - `result.data.has_invite` (integer)
    Whether an account login invitation exists.
*  - Account invitation exists.
*  - Account invitation does  exist.
    Enum: 0, 1

  - `result.data.has_siblings` (integer)
    Whether the service account shares a full_username value with another service account.
*  - Shares.
*  - Does  share.
    Enum: 0, 1

  - `result.data.invite_expiration` (integer)
    When the invitation expires.
    Example: 1591718154

  - `result.data.issues` (array)
    Information about any issues or problems with the subaccount.

  - `result.data.issues.area` (string)
    The affected section of cPanel & WHM.
    Example: "quota"

  - `result.data.issues.limit` (integer)
    The set quota megabyte (MB) limit for the affected subaccount.
    Example: 1500

  - `result.data.issues.message` (string)
    The description of the issue.
    Example: "Your account is over quota."

  - `result.data.issues.service` (string)
    The affected service.
    Enum: "email", "ftp", "webdisk"

  - `result.data.issues.type` (string)
    The type of issue.
    Enum: "error", "warning", "info"

  - `result.data.issues.used` (integer)
    The number of megabytes (MB) that the account currently uses.
    Example: 2000

  - `result.data.merge_candidates` (array)
    An array of objects that represents the service accounts that the system could merge for this subaccount.
    Example: []

  - `result.data.parent_type` (string,null)
    The type of account that could own the service account.
*  - A subaccount.
*  - A hypothetical subaccount that does  yet exist, but the user could create as part of a merge.
*  -  a merge candidate.
    Enum: "sub", "hypothetical"

  - `result.data.phone_number` (string)
    The subaccount user's phone number. A valid phone number that conforms to [ITU-T](https://en.wikipedia.org/wiki/ITU-T)'s [E.164](https://en.wikipedia.org/wiki/E.164) -recommended standard for the representation of telephone numbers.
    Example: "+15551234567"

  - `result.data.real_name` (string)
    The name of the subaccount's user.
    Example: "John Doe"

  - `result.data.services` (object)
    An object containing information about the subaccount's access to email, FTP, and Web Disk.

  - `result.data.services.email` (object)
    An object containing the information that indicates the subaccount's email status.

  - `result.data.services.email.enabled` (integer)
    Whether the subaccount can access Webmail, POP, and IMAP services.
*  - Can access.
*  -  access.
    Enum: 0, 1

  - `result.data.services.email.quota` (integer)
    The maximum amount of disk space allocated to subaccount's email account.
    Example: 100

  - `result.data.services.ftp` (object)
    An object containing the information that indicates the subaccount's FTP status.

  - `result.data.services.ftp.enabled` (integer)
    Whether the subaccount can access FTP.
*  - Can access.
*  -  access.
    Enum: 0, 1

  - `result.data.services.ftp.homedir` (string)
    The subaccount's FTP home directory relative to the cPanel account's home.
    Example: "/subaccount"

  - `result.data.services.ftp.quota` (integer)
    The subaccount's FTP disk space quota.
*  - Unlimited.
    Example: 100

  - `result.data.services.special` (integer)
    Whether the account is a system-created special account that the user cannot remove.
*  - A special account.
*  -  a special account.
    Enum: 0, 1

  - `result.data.services.webdisk` (object)
    An object containing information that indicates the subaccount's Web Disk status.

  - `result.data.services.webdisk.enabled` (integer)
    Whether the subaccount can access Web Disk.
*  - Can access.
*  -  access.
    Enum: 0, 1

  - `result.data.services.webdisk.homedir` (string)
    The subaccount's Web Disk home directory relative to the cPanel account's home directory.
    Example: "/bob"

  - `result.data.services.webdisk.perms` (string)
    Whether to grant write permissions to the subaccount.
*  - Read-only permissions.
*  - Read and write permissions.
    Enum: "ro", "rw"

  - `result.data.services.webdisk.private` (integer)
    Whether to set the Web Disk directory's permissions to public or private.
*  - Private (0700).
*  - Public (0755).
    Enum: 0, 1

  - `result.data.special` (integer)
    Whether the account is a system-created special account that the user  remove.
*  — A special account.
*  —  a special account.
    Enum: 0, 1

  - `result.data.sub_account_exists` (integer,null)
    Whether a subaccount exists with the same username.
*  - Exists.
*  - Does  exist.



The function returns a  value if the account is  a service account.
    Enum: 0, 1

  - `result.data.synced_password` (integer,null)
    Whether the user has synchronized the passwords for each of the subaccount's service accounts.
*  - Synchronized.
*  - Not synchronized.



The function returns a  value if the account is  a subaccount.
    Enum: 0, 1

  - `result.data.type` (string)
    The type of account.
*  - A subaccount.
*  - A hypothetical subaccount that does not exist, but that the user could create as part of a merge.
*  - A service account.
*  - The cPanel account.
    Enum: "sub", "hypothetical", "service", "cpanel"

  - `result.data.username` (string)
    The username for the subaccount. A username that meets the subaccount name limitations.
- Length  64 characters.
- Characters  a-z, A-Z, 0-9, dot (.), hyphen (-), underscore (_).



This value does  include the domain name.
    Example: "example"

  - `result.errors` (array,null)
    List of errors if the API failed.

  - `result.messages` (array,null)
    List of messages generated by the API.

  - `result.metadata` (object)

  - `result.metadata.transformed` (integer)
    Post-processing may have transformed the data.
    Enum: 1

  - `result.status` (integer)
    *  - Success.
*  - Failed. Check the  field for more details.
    Enum: 0, 1

  - `result.warnings` (array,null)
    List of warnings generated by the API. Warnings describe non-critical failures or other problematic conditions noted while running an API.

