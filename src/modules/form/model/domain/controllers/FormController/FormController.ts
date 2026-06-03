import { getValueByPath } from '../../../../lib';
import type { TFormState, TFormValues } from '../../../../types';
import type { FormService } from '../../services';

export class FormController<TValues extends TFormValues = TFormValues> {
  constructor(
    private readonly params: {
      formService: FormService<TValues>;
    },
  ) {}

  get state(): TFormState<TValues> {
    return this.params.formService.state;
  }

  get values(): TValues {
    return (this.state.values ?? {}) as TValues;
  }

  get errors() {
    return this.state.errors;
  }

  get isValid() {
    return this.state.valid;
  }

  get isInvalid() {
    return this.state.invalid;
  }

  get isSubmitting() {
    return this.state.submitting;
  }

  getValue = <TValue = unknown>(params: { name: string }): TValue => {
    const { name } = params;

    return getValueByPath<TValue>({ values: this.values, name });
  };

  hasValidationError = () => {
    return this.hasValidationErrorByValue(this.errors);
  };

  private hasValidationErrorByValue = (errors: unknown): boolean => {
    if (errors === null || errors === undefined) {
      return false;
    }

    if (typeof errors === 'string') {
      return true;
    }

    if (Array.isArray(errors)) {
      if (errors.length === 0) {
        return true;
      }

      return errors.some(this.hasValidationErrorByValue);
    }

    if (typeof errors === 'object') {
      return Object.values(errors).some(this.hasValidationErrorByValue);
    }

    return false;
  };
}
