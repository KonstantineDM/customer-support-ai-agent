export namespace CreateTenantBoundary {
  export interface Input {
    name: string;
    config: Record<string, unknown>;
  }

  export interface Output {
    id: string;
  }
}
