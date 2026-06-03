import dayjs from 'dayjs';
import type { ConfigType } from 'dayjs';

import { DD_MM_YYYY, DD_MM_YYYY_HH_MM, DD_MM_YYYY_HH_MM_SS } from '../../../../constants';
import type { TFormattedDateAll } from '../../../../types';

type TNullableDateValue = ConfigType | null | undefined;
type TWithDateValue<TParams extends object = {}> = TParams & {
  value?: TNullableDateValue;
};

export class DateController {
  constructor() {}

  get currentDate() {
    return new Date();
  }

  get fullYear() {
    return this.currentDate.getFullYear();
  }

  get currentDayStart() {
    return this.formatAll({ value: dayjs(this.currentDate).startOf('day') });
  }

  get currentDayEnd() {
    return this.formatAll({ value: dayjs(this.currentDate).endOf('day') });
  }

  get currentMonthStart() {
    return this.formatAll({ value: dayjs(this.currentDate).startOf('month') });
  }

  get currentMonthEnd() {
    return this.formatAll({ value: dayjs(this.currentDate).endOf('month') });
  }

  get maxDate() {
    const date = this.currentDate;

    date.setFullYear(3000);

    return date;
  }

  toDate = (params: TWithDateValue<{ fallback?: TNullableDateValue }> = {}) => {
    return this.toDayjs(params)?.toDate() ?? null;
  };

  format = (params: TWithDateValue<{ format?: string; fallback?: string }> = {}) => {
    const { format = DD_MM_YYYY, fallback = '' } = params;

    const date = this.toDayjs(params);

    return date?.format(format) ?? fallback;
  };

  formatAll = (params: TWithDateValue<{ fallback?: string }> = {}): TFormattedDateAll => {
    return {
      ddMmYyyy: this.format(params),
      ddMmYyyyHhMm: this.format({
        ...params,
        format: DD_MM_YYYY_HH_MM,
      }),
      ddMmYyyyHhMmSs: this.format({
        ...params,
        format: DD_MM_YYYY_HH_MM_SS,
      }),
    };
  };

  private toDayjs = (params: TWithDateValue<{ fallback?: TNullableDateValue }> = {}) => {
    const { value, fallback = null } = params;

    const dateValues = [value, fallback];

    for (const dateValue of dateValues) {
      if (dateValue === null || dateValue === undefined) {
        continue;
      }

      const date = dayjs(dateValue);

      if (date.isValid()) {
        return date;
      }
    }

    return null;
  };
}
