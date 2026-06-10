import { Tenant } from '@tenant/domain/entities/tenant.entity';
import { TenantName, TenantUuid } from '@tenant/domain/value-objects';

export interface TenantRepository {
  save(tenant: Tenant): Promise<Tenant>;

  findOneById(id: TenantUuid): Promise<Tenant | null>;

  findOneByName(name: TenantName): Promise<Tenant | null>;
}
