import { ComponentType } from 'react';

import type { FieldRenderProps } from 'react-final-form';

type TWithFinalFormField = FieldRenderProps<unknown> & {
  onChange?: (...args: unknown[]) => void;
};

export const withFinalFormField = <T extends Record<string, unknown>>(InputComponent: ComponentType<T>) => {
  return function (props: TWithFinalFormField & T) {
    const { input, onChange: onChangeFromProps, ...otherProps } = props;

    const onChangeHandler = (...args: unknown[]) => {
      input.onChange(args[0]);
      onChangeFromProps?.(...args);
    };

    return (
      <InputComponent
        {...(otherProps as T)}
        input={input}
        value={input?.value}
        onChange={onChangeHandler}
      />
    );
  };
};
