import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TypeOrmTenantRepository } from './infrastructure/repositories/tenant.repository';
import { TenantTypeOrmSchema } from './infrastructure/schemas/tenant.typeorm.schema';

@Module({
  imports: [TypeOrmModule.forFeature([TenantTypeOrmSchema])],
  controllers: [],
  providers: [
    /* repositories */
    {
      provide: 'TENANT_REPOSITORY',
      useClass: TypeOrmTenantRepository,
    },
  ],
  exports: [],
})
export class TenantModule {}
