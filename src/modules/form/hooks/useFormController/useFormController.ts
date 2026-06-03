import { withInjectedClassHook } from '@/lib/hocs';

import { FormController } from '../../model';
import type { TFormValues } from '../../types';
import { useFormService } from '../useFormService';

export const useFormController = withInjectedClassHook(
  () => ({
    formService: useFormService<TFormValues>(),
  }),
  FormController,
) as <TValues extends TFormValues = TFormValues>() => FormController<TValues>;
