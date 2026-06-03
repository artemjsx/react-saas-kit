import { withInjectedClassHook } from '@/lib/hocs';

import { ViewportController } from '../../model';
import { useViewportService } from '../useViewportService';

export const useViewportController = withInjectedClassHook(
  () => ({ viewportService: useViewportService() }),
  ViewportController,
);
