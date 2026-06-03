import { useForm as useReactFinalForm, useFormState } from 'react-final-form';

import { withInjectedClassHook } from '@/lib/hocs';

import { FormService } from '../../model';
import type { TFormValues } from '../../types';

export const useFormService = withInjectedClassHook(
  () => ({
    form: useReactFinalForm<TFormValues>(),
    formState: useFormState<TFormValues>(),
  }),
  FormService,
) as <TValues extends TFormValues = TFormValues>() => FormService<TValues>;
