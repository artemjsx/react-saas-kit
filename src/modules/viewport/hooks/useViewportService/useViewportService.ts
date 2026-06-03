import { withInjectedClassHook } from '@/lib/hocs';

import { ViewportService, useViewportContext } from '../../model';

export const useViewportService = withInjectedClassHook(
  () => ({ viewportContext: useViewportContext() }),
  ViewportService,
);
