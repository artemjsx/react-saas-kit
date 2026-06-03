import { ETestResult, ETestType } from '../../types';
import { createTestName } from './createTestName';

describe('[Утилита] Тест для createTestName', () => {
  describe(ETestResult.Success, () => {
    it('Возвращает имя теста', () => {
      const result = createTestName({ name: 'useStableClass', type: ETestType.Hook });

      expect(result).toBe('[Хук] Тест для useStableClass');
    });
  });

  describe(ETestResult.Corner, () => {
    it('Возвращает имя без названия', () => {
      const result = createTestName({ name: '', type: ETestType.Utility });

      expect(result).toBe('[Утилита] Тест для ');
    });
  });

  describe(ETestResult.Error, () => {
    it('Пробрасывает ошибку', () => {
      expect(() => createTestName(null as unknown as Parameters<typeof createTestName>[0])).toThrow(TypeError);
    });
  });
});
