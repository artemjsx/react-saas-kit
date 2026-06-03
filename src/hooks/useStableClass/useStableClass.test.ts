import { renderHook } from '@testing-library/react';

import { ETestResult, ETestType, createTestName } from '@/test-helper';

import { useStableClass } from './useStableClass';

type TTestController = {
  value: number;
};

class TestController {
  readonly value: number;

  constructor(params: TTestController) {
    this.value = params.value;
  }
}

describe(createTestName({ type: ETestType.Hook, name: 'useStableClass' }), () => {
  describe(ETestResult.Success, () => {
    it('Создает экземпляр', () => {
      const { result } = renderHook(() => useStableClass(TestController, { value: 1 }));

      expect(result.current).toBeInstanceOf(TestController);
      expect(result.current.value).toBe(1);
    });
  });

  describe(ETestResult.Corner, () => {
    it('Сохраняет экземпляр', () => {
      const { result, rerender } = renderHook(
        ({ value }: TTestController) => useStableClass(TestController, { value }),
        {
          initialProps: { value: 1 },
        },
      );

      const initialController = result.current;

      rerender({ value: 1 });

      expect(result.current).toBe(initialController);
    });
  });

  describe(ETestResult.Error, () => {
    it('Пробрасывает ошибку', () => {
      const error = new Error('Ошибка конструктора');

      class ErrorController {
        constructor() {
          throw error;
        }
      }

      expect(() => renderHook(() => useStableClass(ErrorController, {}))).toThrow(error);
    });
  });
});
