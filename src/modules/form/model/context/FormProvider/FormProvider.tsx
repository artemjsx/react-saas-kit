import { Form } from 'react-final-form';

import type { TFormProvider, TFormValues } from '../../../types';

export const FormProvider = <TValues extends TFormValues = TFormValues>(props: TFormProvider<TValues>) => {
  const { children, ...formProps } = props;

  return (
    <Form<TValues>
      {...formProps}
      render={() => <>{children}</>}
    />
  );
};
