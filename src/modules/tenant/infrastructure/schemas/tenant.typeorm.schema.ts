import { Tenant } from '@tenant/domain/entities/tenant.entity';
import {
  TenantConfig,
  TenantName,
  TenantUuid,
} from '@tenant/domain/value-objects';
import { EntitySchema } from 'typeorm';

export const TenantTypeOrmSchema = new EntitySchema<Tenant>({
  name: 'Tenant',
  target: Tenant,
  tableName: 'tenants',
  columns: {
    id: {
      type: 'uuid',
      generated: 'uuid',
      primary: true,
      nullable: false,
      transformer: {
        from: (value: string): TenantUuid => new TenantUuid(value),
        to: (value: TenantUuid): string => value.value,
      },
    },
    name: {
      type: 'varchar',
      nullable: false,
      transformer: {
        from: (value: string): TenantName => new TenantName(value),
        to: (value: TenantName): string => value.value,
      },
    },
    config: {
      type: 'jsonb',
      nullable: false,
      default: '{}',
      transformer: {
        from: (value: Record<string, unknown>): TenantConfig =>
          new TenantConfig(value),
        to: (value: TenantConfig): Record<string, unknown> => value.value,
      },
    },
    createdAt: {
      type: 'timestamp',
      nullable: false,
      default: () => 'CURRENT_TIMESTAMP',
      createDate: true,
    },
    updatedAt: {
      type: 'timestamp',
      nullable: false,
      default: () => 'CURRENT_TIMESTAMP',
      updateDate: true,
    },
    deletedAt: {
      type: 'timestamp',
      nullable: true,
      default: null,
      deleteDate: true,
    },
  },
});
