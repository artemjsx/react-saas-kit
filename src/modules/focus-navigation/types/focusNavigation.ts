import type { MutableRefObject } from 'react';

export type TFocusNavigationScope = {
  scopeId: string;
  withFocusStyle?: boolean;
  actionOnEnter?: () => void;
};

export type TFocusNavigationScopeRecord = {
  scope: TFocusNavigationScope;
  element: HTMLElement;
};

export type TFocusNavigationContext = {
  scopesRef: MutableRefObject<Map<string, TFocusNavigationScopeRecord>>;
};

export type TFocusNavigationItemAttributes = {
  scopeId: string;
  itemId: string;
  rowIndex: number;
  columnIndex: number;
  disabled?: boolean;
};
