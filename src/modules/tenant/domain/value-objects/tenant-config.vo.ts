import { deepStrictEqual } from 'assert';

export class TenantConfig {
  constructor(public readonly _value: Record<string, unknown>) {}

  get value() {
    return this._value;
  }

  public equals(other: TenantConfig): boolean {
    if (!other) return false;

    try {
      deepStrictEqual(this.value, other.value);
      return true;
    } catch (error) {
      return false;
    }
  }
}
