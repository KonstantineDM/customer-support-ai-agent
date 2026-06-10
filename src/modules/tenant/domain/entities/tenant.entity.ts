import { TenantEntityInput } from '../types/tenant-entity-input.type';
import { TenantConfig, TenantName, TenantUuid } from '../value-objects';

export class Tenant {
  private constructor(
    public readonly id: TenantUuid,
    public readonly name: TenantName,
    public readonly config: TenantConfig,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
    public readonly deletedAt: Date | null,
  ) {}

  public static create(input: TenantEntityInput): Tenant {
    const id = TenantUuid.generate();
    const name = new TenantName(input.name);
    const config = new TenantConfig(input.config || {});
    const createdAt = new Date();
    const updatedAt = new Date();
    const deletedAt = null;

    return new Tenant(id, name, config, createdAt, updatedAt, deletedAt);
  }
}
