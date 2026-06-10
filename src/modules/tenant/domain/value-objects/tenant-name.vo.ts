import { InvalidTenantNameLengthException } from '@tenant/domain/exceptions';

export class TenantName {
  constructor(public readonly _value: string) {
    this.validate();
  }

  get value(): string {
    return this._value;
  }

  public equals(other: TenantName): boolean {
    if (!other) return false;
    return this.value === other.value;
  }

  private validate(): void {
    this.validateLength();
  }

  private validateLength(): void {
    const MIN_LENGTH = 3;
    const MAX_LENGTH = 256;

    if (this._value.length < MIN_LENGTH || this._value.length > MAX_LENGTH) {
      throw new InvalidTenantNameLengthException({
        currentLength: this._value.length,
        minLength: MIN_LENGTH,
        maxLength: MAX_LENGTH,
      });
    }
  }
}
