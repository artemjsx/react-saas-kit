import { withInjectedClassHook } from '@/lib/hocs';

import { DateController } from '../../model';

export const useDateController = withInjectedClassHook(() => ({}), DateController);
