import { useDateController } from '@/modules/date';

import { withInjectedClassHook } from '@/lib/hocs';

import { BrandController } from '../../model';

export const useBrandController = withInjectedClassHook(
  () => ({
    dateController: useDateController(),
  }),
  BrandController,
);
