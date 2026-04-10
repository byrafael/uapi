# SSE Task Management

API Development Tools / SSE Task Management

## Remove item from task queue

 - [GET /UserTasks/delete](https://api.docs.cpanel.net/specifications/cpanel.openapi/sse-task-management/usertasks::delete.md): This function deletes a process from the user task queue.

Each cPanel account uses a separate user task queue in order to ensure that
processes for one user do not impede another user on the server.

Git Version Control*
interface () uses the user task queue
to clone repositories (via the  function).
* For more information, read our
Task Queue Monitor documentation.

## Return task queue information

 - [GET /UserTasks/retrieve](https://api.docs.cpanel.net/specifications/cpanel.openapi/sse-task-management/retrieve.md): This function retrieves a cPanel account's user task queue information.

Each cPanel account uses a separate user task queue in order to ensure that
processes for one user do not impede another user on the server.

Git Version Control*
interface () uses the user task queue
to clone repositories (via the  function).
* For more information, read our
Task Queue Monitor documentation.

