import { Injectable } from '@nestjs/common';
import { CreateTenantBoundary } from './create-tenant.boundary';
import Input = CreateTenantBoundary.Input;
import Output = CreateTenantBoundary.Output;

@Injectable()
export class CreateTenantUseCase {
  constructor() {}

  async execute(input: Input): Promise<Output> {
    try {
      return true;
    } catch (error) {
      // TODO: use case custom error handler
      throw error;
    }
  }
}
