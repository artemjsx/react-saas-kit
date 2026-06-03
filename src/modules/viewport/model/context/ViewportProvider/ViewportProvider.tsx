import { createContext, FC, PropsWithChildren, useContext, useEffect, useState } from 'react';

import { debounce } from '@/lib/utils';

import { INITIAL_VIEWPORT_STATE } from '../../../constants';
import { useSetViewportSnapshotProcess } from '../../../hooks';
import { EViewportRole, type TViewportContext, type TViewportState } from '../../../types';

type TViewportProvider = {
  role?: EViewportRole;
};

const VIEWPORT_RESIZE_DEBOUNCE_DELAY = 100;

const ViewportContext = createContext<TViewportContext>({
  viewportState: INITIAL_VIEWPORT_STATE,
  setViewportState: () => {},
});

const ViewportResizeObserver = () => {
  const { run: setViewportSnapshot } = useSetViewportSnapshotProcess();

  useEffect(() => {
    const windowVisualViewport = window?.visualViewport;

    const calculateSize = () => {
      const width = Math.round(windowVisualViewport?.width ?? window.innerWidth);
      const height = Math.round(windowVisualViewport?.height ?? window.innerHeight);
      const devicePixelRatio = window.devicePixelRatio ?? 1;

      setViewportSnapshot({
        width,
        height,
        devicePixelRatio,
      });
    };

    const debouncedCalculateSize = debounce(calculateSize, VIEWPORT_RESIZE_DEBOUNCE_DELAY);

    calculateSize();

    window.addEventListener('resize', debouncedCalculateSize, { passive: true });
    window.addEventListener('orientationchange', debouncedCalculateSize, { passive: true });
    windowVisualViewport?.addEventListener('resize', debouncedCalculateSize, { passive: true });
    windowVisualViewport?.addEventListener('scroll', debouncedCalculateSize, { passive: true });

    return () => {
      debouncedCalculateSize.cancel();
      window.removeEventListener('resize', debouncedCalculateSize);
      window.removeEventListener('orientationchange', debouncedCalculateSize);
      windowVisualViewport?.removeEventListener('resize', debouncedCalculateSize);
      windowVisualViewport?.removeEventListener('scroll', debouncedCalculateSize);
    };
  }, [setViewportSnapshot]);

  return null;
};

export const ViewportProvider: FC<PropsWithChildren<TViewportProvider>> = (props) => {
  const { children, role: initialRole = EViewportRole.Mobile } = props;

  const [viewportState, setViewportState] = useState<TViewportState>(() => ({
    ...INITIAL_VIEWPORT_STATE,
    role: initialRole,
    isMobile: initialRole === EViewportRole.Mobile,
    isTablet: initialRole === EViewportRole.Tablet,
    isDesktop: initialRole === EViewportRole.Desktop,
    breakpoint: INITIAL_VIEWPORT_STATE.breakpoint,
  }));

  return (
    <ViewportContext.Provider
      value={{
        viewportState,
        setViewportState,
      }}
    >
      <ViewportResizeObserver />

      {children}
    </ViewportContext.Provider>
  );
};

export const useViewportContext = () => {
  return useContext(ViewportContext);
};
