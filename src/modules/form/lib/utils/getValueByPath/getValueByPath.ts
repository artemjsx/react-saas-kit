import { TFormValues } from '../../../types';

export const getValueByPath = <TValue = unknown>(params: { values: TFormValues; name: string }): TValue => {
  const { values, name } = params;

  const path = String(name)
    .replace(/\[(\w+)\]/g, '.$1')
    .split('.')
    .filter(Boolean);

  return path.reduce<unknown>((acc, key) => {
    if (acc === null || acc === undefined || typeof acc !== 'object') {
      return undefined;
    }

    return (acc as Record<string, unknown>)[key];
  }, values) as TValue;
};
