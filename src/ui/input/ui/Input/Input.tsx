import { ChangeEvent, ComponentPropsWithoutRef, ReactNode, forwardRef, useCallback, useState } from 'react';

import { clsx } from 'clsx';

import { withFinalFormField } from '@/lib/hocs';

import { Typography } from '../../../typography';

import styles from './Input.module.css';

const CLASS_NAME_SIZE_MAP = {
  32: styles.size32,
  40: styles.size40,
  48: styles.size48,
};

type TInput = {
  size?: 32 | 40 | 48;
  type?: 'text' | 'number' | 'email' | 'password';
  label?: string;
  iconStart?: ReactNode;
} & Pick<
  ComponentPropsWithoutRef<'input'>,
  | 'id'
  | 'name'
  | 'value'
  | 'placeholder'
  | 'disabled'
  | 'required'
  | 'onChange'
  | 'className'
  | 'aria-label'
  | 'aria-labelledby'
>;

export const Input = forwardRef<HTMLInputElement, TInput>((props, ref) => {
  const {
    value,
    onChange,
    size = 40,
    className,
    type = 'text',
    placeholder,
    disabled,
    required,
    label,
    iconStart,
    id,
    name,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledby,
  } = props;

  const [searchValue, setSearchValue] = useState(value);
  const [isFocused, setIsFocused] = useState(false);

  const onChangeHandler = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      setSearchValue(event.target.value);

      onChange?.(event);
    },
    [onChange],
  );

  const onFocusHandler = useCallback(() => {
    setIsFocused(true);
  }, []);

  const onBlurHandler = useCallback(() => {
    setIsFocused(false);
  }, []);

  return (
    <label className={styles.root}>
      {label && (
        <Typography
          as='span'
          className={styles.label}
        >
          {label}

          <Typography
            as='span'
            className={styles.required}
          >
            *
          </Typography>
        </Typography>
      )}

      <div className={clsx(styles.inputWrapper, CLASS_NAME_SIZE_MAP[size], isFocused && styles.focused)}>
        {iconStart && <span className={styles.icon}>{iconStart}</span>}

        <input
          ref={ref}
          id={id}
          name={name}
          value={searchValue}
          disabled={disabled}
          required={required}
          placeholder={placeholder}
          type={type}
          className={clsx(styles.input, className)}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledby}
          onChange={onChangeHandler}
          onFocus={onFocusHandler}
          onBlur={onBlurHandler}
        />
      </div>
    </label>
  );
});

export const InputFinalForm = withFinalFormField(Input);
