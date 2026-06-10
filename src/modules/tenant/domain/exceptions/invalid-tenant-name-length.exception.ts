import { BaseDomainException } from '@shared/exceptions/base-domain.exception';

type ExceptionData = {
  maxLength: number;
  minLength: number;
  currentLength: number;
};

export class InvalidTenantNameLengthException extends BaseDomainException<ExceptionData> {
  code = 'invalid_tenant_name_length';
}
