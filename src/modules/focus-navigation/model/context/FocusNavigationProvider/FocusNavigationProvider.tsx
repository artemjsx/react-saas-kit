import { FC, PropsWithChildren, createContext, useContext, useMemo, useRef } from 'react';

import type { TFocusNavigationContext, TFocusNavigationScopeRecord } from '../../../types';

const FocusNavigationContext = createContext<TFocusNavigationContext | null>(null);

export const FocusNavigationProvider: FC<PropsWithChildren> = (props) => {
  const { children } = props;

  const scopesRef = useRef<Map<string, TFocusNavigationScopeRecord>>(new Map());

  const value = useMemo<TFocusNavigationContext>(() => {
    return {
      scopesRef,
    };
  }, []);

  return <FocusNavigationContext.Provider value={value}>{children}</FocusNavigationContext.Provider>;
};

export const useFocusNavigationContext = (): TFocusNavigationContext => {
  const context = useContext(FocusNavigationContext);

  if (!context) {
    throw new Error('useFocusNavigationContext must be used inside FocusNavigationProvider');
  }

  return context;
};
