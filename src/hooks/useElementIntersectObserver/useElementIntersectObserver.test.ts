import { act, renderHook } from '@testing-library/react';

import { ETestResult, ETestType, createTestName } from '@/test-helper';

import { useElementIntersectObserver } from './useElementIntersectObserver';

const createIntersectionObserverEntry = (element: Element): IntersectionObserverEntry => {
  const rect = element.getBoundingClientRect();

  return {
    boundingClientRect: rect,
    intersectionRatio: 1,
    intersectionRect: rect,
    isIntersecting: true,
    rootBounds: null,
    target: element,
    time: 0,
  };
};

const createIntersectionObserverMock = () => {
  const disconnect = jest.fn();
  const observe = jest.fn();
  const observer = {
    disconnect,
    observe,
    root: null,
    rootMargin: '',
    scrollMargin: '',
    takeRecords: jest.fn(() => []),
    thresholds: [],
    unobserve: jest.fn(),
  } satisfies IntersectionObserver;
  let observerCallback: IntersectionObserverCallback = () => undefined;

  const IntersectionObserverMock = jest.fn((callback: IntersectionObserverCallback) => {
    observerCallback = callback;

    return observer;
  });

  return {
    disconnect,
    IntersectionObserverMock,
    observer,
    observe,
    getObserverCallback: () => observerCallback,
  };
};

describe(createTestName({ type: ETestType.Hook, name: 'useElementIntersectObserver' }), () => {
  const originalIntersectionObserver = globalThis.IntersectionObserver;

  afterEach(() => {
    globalThis.IntersectionObserver = originalIntersectionObserver;
  });

  describe(ETestResult.Success, () => {
    it('Вызывает обработчик', () => {
      const { getObserverCallback, IntersectionObserverMock, observe, observer } = createIntersectionObserverMock();

      globalThis.IntersectionObserver = IntersectionObserverMock as unknown as typeof IntersectionObserver;

      const onIntersect = jest.fn();
      const { result } = renderHook(() => useElementIntersectObserver(onIntersect));
      const element = document.createElement('div');

      act(() => result.current(element));

      const entry = createIntersectionObserverEntry(element);

      getObserverCallback()([entry], observer);

      expect(observe).toHaveBeenCalledWith(element);
      expect(onIntersect).toHaveBeenCalledWith(element, entry);
    });
  });

  describe(ETestResult.Corner, () => {
    it('Не наблюдает элемент', () => {
      const { IntersectionObserverMock, observe } = createIntersectionObserverMock();

      globalThis.IntersectionObserver = IntersectionObserverMock as unknown as typeof IntersectionObserver;

      const onIntersect = jest.fn();
      const { result } = renderHook(() => useElementIntersectObserver(onIntersect, { enabled: false }));
      const element = document.createElement('div');

      act(() => result.current(element));

      expect(IntersectionObserverMock).not.toHaveBeenCalled();
      expect(observe).not.toHaveBeenCalled();
      expect(onIntersect).not.toHaveBeenCalled();
    });

    it('Вызывает обработчик без браузерного API', () => {
      globalThis.IntersectionObserver = undefined as unknown as typeof IntersectionObserver;

      const onIntersect = jest.fn();
      const { result } = renderHook(() => useElementIntersectObserver(onIntersect));
      const element = document.createElement('div');

      act(() => result.current(element));

      expect(onIntersect).toHaveBeenCalledWith(element);
    });
  });

  describe(ETestResult.Error, () => {
    it('Пробрасывает ошибку обработчика', () => {
      const { getObserverCallback, IntersectionObserverMock, observer } = createIntersectionObserverMock();

      globalThis.IntersectionObserver = IntersectionObserverMock as unknown as typeof IntersectionObserver;

      const error = new Error('Ошибка обработчика');
      const onIntersect = jest.fn(() => {
        throw error;
      });
      const { result } = renderHook(() => useElementIntersectObserver(onIntersect));
      const element = document.createElement('div');

      act(() => result.current(element));

      const entry = createIntersectionObserverEntry(element);

      expect(() => getObserverCallback()([entry], observer)).toThrow(error);
    });
  });
});
