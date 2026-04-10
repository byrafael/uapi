import type { UapiMetadata } from "../types/uapi";

export class CpanelUapiError extends Error {
  public constructor(message: string, options?: ErrorOptions) {
    super(message, options);
    this.name = new.target.name;
  }
}

export interface CpanelUapiHttpErrorOptions {
  readonly status: number;
  readonly url: string;
  readonly method: string;
  readonly body: unknown;
  readonly rawBody?: string | null;
}

export class CpanelUapiHttpError extends CpanelUapiError {
  public readonly status: number;
  public readonly url: string;
  public readonly method: string;
  public readonly body: unknown;
  public readonly rawBody: string | null;

  public constructor(message: string, options: CpanelUapiHttpErrorOptions) {
    super(message);
    this.status = options.status;
    this.url = options.url;
    this.method = options.method;
    this.body = options.body;
    this.rawBody = options.rawBody ?? null;
  }
}

export interface CpanelUapiResultErrorOptions {
  readonly module: string;
  readonly func: string;
  readonly errors: null | string[];
  readonly messages: null | string[];
  readonly warnings: null | string[];
  readonly metadata: null | UapiMetadata;
}

export class CpanelUapiResultError extends CpanelUapiError {
  public readonly module: string;
  public readonly func: string;
  public readonly errors: null | string[];
  public readonly messages: null | string[];
  public readonly warnings: null | string[];
  public readonly metadata: null | UapiMetadata;

  public constructor(message: string, options: CpanelUapiResultErrorOptions) {
    super(message);
    this.module = options.module;
    this.func = options.func;
    this.errors = options.errors;
    this.messages = options.messages;
    this.warnings = options.warnings;
    this.metadata = options.metadata;
  }
}
