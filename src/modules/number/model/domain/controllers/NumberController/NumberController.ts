type TWithFractionDigits<TParams extends object> = TParams & {
  digits?: number;
};

const DEFAULT_ROUND_DIGITS = 2;

export class NumberController {
  constructor() {}

  toNumber = (params: TWithFractionDigits<{ value?: number | string | null; fallback?: number }>) => {
    const { value, fallback = 0, digits } = params;

    const number = Number(value);

    return this.round({ number: Number.isFinite(number) ? number : fallback, digits });
  };

  add = (params: TWithFractionDigits<{ firstValue: number; secondValue: number }>) => {
    const { firstValue, secondValue, digits } = params;

    return this.round({ number: firstValue + secondValue, digits });
  };

  multiply = (params: TWithFractionDigits<{ firstValue: number; secondValue: number }>) => {
    const { firstValue, secondValue, digits } = params;

    return this.round({ number: firstValue * secondValue, digits });
  };

  divide = (params: TWithFractionDigits<{ dividend: number; divisor: number }>) => {
    const { dividend, divisor, digits } = params;

    if (divisor === 0) {
      throw new RangeError('Division by zero is not allowed');
    }

    return this.round({ number: dividend / divisor, digits });
  };

  round = (params: TWithFractionDigits<{ number: number }>) => {
    const { number, digits = DEFAULT_ROUND_DIGITS } = params;

    return Number(number.toFixed(digits));
  };

  formatFraction = (params: TWithFractionDigits<{ number: number }>) => {
    const { number, digits = DEFAULT_ROUND_DIGITS } = params;

    const [int, frac] = number.toFixed(digits).split('.');

    if (!frac || Number(frac) === 0) {
      return int;
    }

    const trimmedFrac = frac.replace(/0+$/, '');

    return `${int}.${trimmedFrac}`;
  };
}
