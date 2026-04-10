# Request activation email

This function sends a Site Quality Monitoring activation email to the currently-authenticated Site Quality Monitoring user.


This email contains the Site Quality Monitoring activation code.

Endpoint: GET /SiteQuality/send_activation_email
Version: 11.136.0.0
Security: BasicAuth

## Response 200 fields (application/json):

  - `apiversion` (integer)
    The version of the API.
    Example: 3

  - `func` (string)
    The name of the method called.
    Example: "send_activation_email"

  - `module` (string)
    The name of the module called.
    Example: "SiteQuality"

  - `result` (object)

  - `result.data` (object)
    An object that contains the activation email request status.

  - `result.data.send_activation_email` (integer)
    Whether the request to send an activation email was successful.
*  - The request was successful. An activation email will send.
*  - The request was not successful. An activation email will not send.
    Enum: 0, 1

  - `result.errors` (array,null)
    List of errors if the API failed.

  - `result.messages` (array,null)
    List of messages that the API generated.

  - `result.metadata` (object)

  - `result.status` (integer)
    *  - Success
*  - Failed: Check the  field for more details.
    Enum: 0, 1

  - `result.warnings` (array,null)
    List of warnings that the API generated. Warnings describe non-critical failures or issues the system noted while running an API function.

