import { describe, expect, test } from "bun:test";
import { CpanelUapiClient } from "../src/client/cpanel-uapi-client";

describe("CpanelUapiClient", () => {
  test("executes requests through the transport", async () => {
    const client = new CpanelUapiClient({
      baseUrl: "https://example.com:2083",
      auth: {
        kind: "apiToken",
        username: "rafael",
        token: "secret",
      },
      fetch: async () =>
        new Response(
          JSON.stringify({
            apiversion: 3,
            module: "Variables",
            func: "get_user_information",
            result: {
              status: 1,
              data: {
                user: "rafael",
              },
              errors: null,
              messages: null,
              warnings: null,
              metadata: null,
            },
          }),
          {
            status: 200,
            headers: {
              "Content-Type": "application/json",
            },
          },
        ),
    });

    const response = await client.execute<{ user: string }>(
      "Variables",
      "get_user_information",
    );

    expect(response.result.data.user).toBe("rafael");
  });

  test("exposes service clients", () => {
    const client = new CpanelUapiClient({
      baseUrl: "https://example.com:2083",
      auth: {
        kind: "apiToken",
        username: "rafael",
        token: "secret",
      },
      fetch: async () =>
        new Response(
          JSON.stringify({
            apiversion: 3,
            module: "Email",
            func: "count_pops",
            result: {
              status: 1,
              data: 1,
              errors: null,
              messages: null,
              warnings: null,
              metadata: null,
            },
          }),
          {
            status: 200,
            headers: {
              "Content-Type": "application/json",
            },
          },
        ),
    });

    expect(client.email).toBeDefined();
    expect(client.domains).toBeDefined();
    expect(client.ftp).toBeDefined();
    expect(client.mysql).toBeDefined();
    expect(client.ssl).toBeDefined();
    expect(client.dns).toBeDefined();
    expect(client.dnssec).toBeDefined();
    expect(typeof client.email.countAccounts).toBe("function");
    expect(typeof client.domains.listDomains).toBe("function");
    expect(typeof client.ftp.addFtp).toBe("function");
    expect(typeof client.mysql.createDatabase).toBe("function");
    expect(typeof client.ssl.installSsl).toBe("function");
    expect(typeof client.dns.lookup).toBe("function");
    expect(typeof client.dnssec.enableDnssec).toBe("function");
  });

  test("resolves the package root through Bun exports", async () => {
    const pkg = await import("cpanel-uapi");

    expect(pkg.CpanelUapiClient).toBeDefined();
    expect(pkg.EmailClient).toBeDefined();
    expect(pkg.DomainsClient).toBeDefined();
    expect(pkg.FtpClient).toBeDefined();
    expect(pkg.MysqlClient).toBeDefined();
    expect(pkg.SslClient).toBeDefined();
    expect(pkg.DnsClient).toBeDefined();
    expect(pkg.DnssecClient).toBeDefined();
    expect(typeof pkg.CpanelUapiClient).toBe("function");
  });
});
