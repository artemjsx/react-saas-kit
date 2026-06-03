import { withInjectedClassHook } from '@/lib';

import { FocusNavigationController } from '../../model';
import { useFocusNavigationService } from '../useFocusNavigationService';

export const useFocusNavigationController = withInjectedClassHook(
  () => ({
    service: useFocusNavigationService(),
  }),
  FocusNavigationController,
);
