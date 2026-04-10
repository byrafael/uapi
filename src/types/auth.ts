export type CpanelUapiAuth =
  | {
      kind: "apiToken";
      username: string;
      token: string;
    }
  | {
      kind: "basic";
      username: string;
      password: string;
    };
