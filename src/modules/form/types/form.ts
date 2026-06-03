import type { ComponentProps } from 'react';

import { Form, type FormRenderProps } from 'react-final-form';

export type TFormValues = Record<string, unknown>;

export type TFormApi<TValues extends TFormValues = TFormValues> = FormRenderProps<TValues>['form'];

export type TFormService<TValues extends TFormValues = TFormValues> = {
  form: TFormApi<TValues>;
  formState: TFormState<TValues>;
};

export type TFormState<TValues extends TFormValues = TFormValues> = ReturnType<TFormApi<TValues>['getState']>;

export type TFormProvider<TValues extends TFormValues = TFormValues> = ComponentProps<typeof Form<TValues>>;
