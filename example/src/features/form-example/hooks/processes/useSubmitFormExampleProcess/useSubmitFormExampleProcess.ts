import { useCallback } from 'react';

import { useFormController, useFormService, withInjectedHook } from 'react-saas-kit';

import type { TFormExampleValues } from '../../../types';

export const useSubmitFormExampleProcess = withInjectedHook(
  () => ({
    formController: useFormController<TFormExampleValues>(),
    formService: useFormService<TFormExampleValues>(),
  }),
  (params) => {
    const { formController, formService } = params;

    const run = useCallback(() => {
      formService.submit();

      console.log(formController.values);
    }, [formController, formService]);

    return {
      run,
    };
  },
);
