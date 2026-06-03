import { useRef } from 'react';

import { useElementIntersectObserver } from '@/hooks';

type TUseInfinityScroll = {
  onScroll?: () => void;
};

export const useInfinityScroll = (params: TUseInfinityScroll) => {
  const { onScroll } = params;

  const lastTriggeredRef = useRef<HTMLElement | null>(null);

  const onVisibleScroll = (element: HTMLElement) => {
    if (lastTriggeredRef.current === element) {
      return;
    }

    lastTriggeredRef.current = element;

    onScroll?.();
  };

  return useElementIntersectObserver<HTMLElement>(onVisibleScroll);
};
