# Validate monitoring account existence

This function returns whether the cPanel user has an associated Site Quality Monitoring account.

Endpoint: GET /SiteQuality/has_site_quality_user
Version: 11.136.0.0
Security: BasicAuth

## Response 200 fields (application/json):

  - `apiversion` (integer)
    The version of the API.
    Example: 3

  - `func` (string)
    The name of the method called.
    Example: "has_site_quality_user"

  - `module` (string)
    The name of the module called.
    Example: "SiteQuality"

  - `result` (object)

  - `result.data` (object)
    An object that contains Site Quality Monitoring user attributes.

  - `result.data.has_site_quality_user` (integer)
    Whether the cPanel user has an associated Site Quality Monitoring account.
*  - The user does have an associated account.
*  - The user does not have an associated account.
    Enum: 0, 1

  - `result.errors` (array,null)
    List of errors if the API failed.

  - `result.messages` (array,null)
    List of messages the API generated.

  - `result.metadata` (object)

  - `result.status` (integer)
    *  — Success.
*  — Failed. Check the  field for more details.
    Enum: 0, 1

  - `result.warnings` (array,null)
    List of warnings that the API generated. Warnings describe non-critical failures or issues the system noted while running an API function.

