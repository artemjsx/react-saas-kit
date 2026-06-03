import { useCallback } from 'react';

import type { TFocusNavigationScope } from '../../../types';
import { useFocusNavigationService } from '../../useFocusNavigationService';

export const useRegisterFocusNavigationScopeProcess = () => {
  const focusNavigationService = useFocusNavigationService();

  const register = useCallback(
    (params: { scope: TFocusNavigationScope; element: HTMLElement }) => {
      focusNavigationService.registerScope(params);
    },
    [focusNavigationService],
  );

  const unregister = useCallback(
    (params: { scopeId: string }) => {
      focusNavigationService.unregisterScope(params);
    },
    [focusNavigationService],
  );

  return {
    register,
    unregister,
  };
};
