import { BaseTypeOrmRepository } from '@shared/infrastructure/base.repository';
import { TenantRepository } from '@tenant/application/ports/tenant-repository.port';
import { Tenant } from '@tenant/domain/entities/tenant.entity';
import { TenantName, TenantUuid } from '@tenant/domain/value-objects';
import { DataSource } from 'typeorm';
import { TenantTypeOrmSchema } from '../schemas/tenant.typeorm.schema';

export class TypeOrmTenantRepository
  extends BaseTypeOrmRepository<Tenant>
  implements TenantRepository
{
  constructor(dataSource: DataSource) {
    super(dataSource, TenantTypeOrmSchema);
  }

  async save(tenant: Tenant): Promise<Tenant> {
    return this.repository.save(tenant);
  }

  async findOneById(id: TenantUuid): Promise<Tenant | null> {
    return this.repository.findOneBy({ id });
  }

  async findOneByName(name: TenantName): Promise<Tenant | null> {
    return this.repository.findOneBy({ name });
  }
}
