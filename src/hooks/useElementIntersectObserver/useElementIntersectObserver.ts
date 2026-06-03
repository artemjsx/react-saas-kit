import { RefCallback, useCallback, useEffect, useRef } from 'react';

type TUseElementIntersectObserver = IntersectionObserverInit & {
  enabled?: boolean;
};

type TUseElementIntersectObserverHandler<T extends Element> = (element: T, entry?: IntersectionObserverEntry) => void;

export const useElementIntersectObserver = <T extends Element>(
  onIntersect: TUseElementIntersectObserverHandler<T>,
  options: TUseElementIntersectObserver = {},
): RefCallback<T> => {
  const { enabled = true, root = null, rootMargin, threshold } = options;

  const onIntersectRef = useRef(onIntersect);
  const observerRef = useRef<IntersectionObserver | null>(null);

  onIntersectRef.current = onIntersect;

  const disconnect = useCallback(() => {
    observerRef.current?.disconnect();
    observerRef.current = null;
  }, []);

  const observe = useCallback(
    (element: T | null) => {
      disconnect();

      if (!element || !enabled) {
        return;
      }

      if (typeof IntersectionObserver === 'undefined') {
        onIntersectRef.current(element);

        return;
      }

      observerRef.current = new IntersectionObserver(
        (entries) => {
          const entry = entries.find((entry) => entry.target === element);

          if (entry?.isIntersecting) {
            onIntersectRef.current(element, entry);
          }
        },
        {
          root,
          rootMargin,
          threshold,
        },
      );

      observerRef.current.observe(element);
    },
    [disconnect, enabled, root, rootMargin, threshold],
  );

  useEffect(() => disconnect, [disconnect]);

  return observe;
};
