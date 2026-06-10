import { Tenant } from '@tenant/domain/entities/tenant.entity';
import { TenantDto } from './dto/tenant.dto';

export class TenantMapper {
  static toResponse(tenant: Tenant): TenantDto {
    return {
      id: tenant.id.value,
      name: tenant.name.value,
      config: tenant.config.value,
      createdAt: tenant.createdAt,
      updatedAt: tenant.updatedAt,
      deletedAt: tenant.deletedAt,
    };
  }
}
