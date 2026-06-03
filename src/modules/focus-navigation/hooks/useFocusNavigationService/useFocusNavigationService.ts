import { withInjectedClassHook } from '@/lib';

import { FocusNavigationService, useFocusNavigationContext } from '../../model';

export const useFocusNavigationService = withInjectedClassHook(
  () => ({
    context: useFocusNavigationContext(),
  }),
  FocusNavigationService,
);
