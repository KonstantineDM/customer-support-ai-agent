export class BaseDomainException<T = Record<string, unknown>> extends Error {
  constructor(
    protected readonly data: T | Record<string, unknown> = {},
    protected readonly status: number = 400,
    protected readonly code: string = 'unspecified_domain_error',
    protected readonly customMessage?: string,
  ) {
    super();
  }

  public getData(): T | Record<string, unknown> {
    return this.data;
  }

  public getStatus(): number {
    return this.status;
  }

  public getCode(): string {
    return this.code;
  }

  public getMessage(): string {
    return this.customMessage || this.message;
  }
}
