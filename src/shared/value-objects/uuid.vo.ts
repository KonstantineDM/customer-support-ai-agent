import crypto from 'crypto';

export class Uuid {
  constructor(public readonly _value: string) {}

  get value(): string {
    return this._value;
  }

  public equals(other: Uuid): boolean {
    if (!other) return false;

    return this.value === other.value;
  }

  public static generate(): Uuid {
    return new Uuid(crypto.randomUUID());
  }
}
