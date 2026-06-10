import { Controller, Delete, Post, Put } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('tenants')
@Controller('tenants')
export class TenantController {
  constructor() {}

  @Post()
  @ApiOperation({ summary: 'Create tenant' })
  async createTenant() {}

  @Put(':id')
  @ApiOperation({ summary: 'Update tenant' })
  async updateTenant() {}

  @Delete(':id')
  @ApiOperation({ summary: 'Delete tenant' })
  async deleteTenant() {}
}
