import { ApiProperty } from '@nestjs/swagger';

export class CreateTenantRequestDto {
  @ApiProperty()
  name: string;

  @ApiProperty({ type: Object })
  config: Record<string, unknown>;
}
