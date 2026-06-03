import type { TFormService, TFormValues } from '../../../../types';

export class FormService<TValues extends TFormValues = TFormValues> {
  constructor(private readonly params: TFormService<TValues>) {}

  get form() {
    return this.params.form;
  }

  get state() {
    return this.params.formState;
  }

  change = (params: { name: string; value?: unknown }) => {
    const { name, value } = params;

    this.form.change(name as keyof TValues, value as TValues[keyof TValues]);
  };

  batchChange = (params: Partial<TValues>) => {
    this.form.batch(() => {
      Object.entries(params).forEach(([name, value]) => {
        this.form.change(name as keyof TValues, value as TValues[keyof TValues]);
      });
    });
  };

  submit = async () => {
    return await this.form.submit();
  };

  reset = (params?: Partial<TValues>) => {
    this.form.reset(params);
  };

  restart = (params?: Partial<TValues>) => {
    this.form.restart(params);
  };
}
