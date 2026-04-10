import assert from "node:assert/strict";
import { CpanelUapiClient } from "../dist/index.js";

const client = new CpanelUapiClient({
  baseUrl: "https://example.com:2083",
  auth: {
    kind: "apiToken",
    username: "rafael",
    token: "secret-token",
  },
});

assert.equal(typeof client.execute, "function");
