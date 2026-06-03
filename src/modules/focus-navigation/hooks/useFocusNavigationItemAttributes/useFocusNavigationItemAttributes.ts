import { HTMLAttributes, useMemo } from 'react';

import { FOCUS_NAVIGATION_DATA_ATTRIBUTES } from '../../constants';
import type { TFocusNavigationItemAttributes } from '../../types';

export const useFocusNavigationItemAttributes = (
  params: TFocusNavigationItemAttributes,
): HTMLAttributes<HTMLDivElement> => {
  const { scopeId, itemId, rowIndex, columnIndex, disabled } = params;

  const memoizedAttributes = useMemo(() => {
    return {
      [FOCUS_NAVIGATION_DATA_ATTRIBUTES.item]: '',
      [FOCUS_NAVIGATION_DATA_ATTRIBUTES.scopeId]: scopeId,
      [FOCUS_NAVIGATION_DATA_ATTRIBUTES.itemId]: itemId,
      [FOCUS_NAVIGATION_DATA_ATTRIBUTES.rowIndex]: rowIndex,
      [FOCUS_NAVIGATION_DATA_ATTRIBUTES.columnIndex]: columnIndex,
      [FOCUS_NAVIGATION_DATA_ATTRIBUTES.disabled]: disabled ? 'true' : undefined,
    } as HTMLAttributes<HTMLDivElement>;
  }, [columnIndex, disabled, itemId, rowIndex, scopeId]);

  return memoizedAttributes;
};
