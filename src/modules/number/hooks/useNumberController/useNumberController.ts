import { withInjectedClassHook } from '@/lib/hocs';

import { NumberController } from '../../model';

export const useNumberController = withInjectedClassHook(() => ({}), NumberController);
