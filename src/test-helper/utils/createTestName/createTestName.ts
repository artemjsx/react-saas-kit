import type { ETestType } from '../../types';

type TCreateTestName = {
  name: string;
  type: ETestType;
};

export const createTestName = (params: TCreateTestName): string => {
  const { name, type } = params;

  return `[${type}] Тест для ${name}`;
};
