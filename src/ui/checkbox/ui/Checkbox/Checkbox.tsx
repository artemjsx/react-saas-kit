import { ChangeEventHandler, ComponentPropsWithoutRef, FC, useId, useState } from 'react';

import { clsx } from 'clsx';
import { Check } from 'lucide-react';

import { Typography } from '../../../typography';

import styles from './Checkbox.module.css';

type TCheckbox = {
  size?: 16 | 20 | 24;
  label?: string;
} & Pick<
  ComponentPropsWithoutRef<'input'>,
  | 'id'
  | 'name'
  | 'checked'
  | 'defaultChecked'
  | 'disabled'
  | 'required'
  | 'value'
  | 'onChange'
  | 'className'
  | 'aria-label'
  | 'aria-labelledby'
>;

const CHECKBOX_SIZE_CLASS_NAME_MAP = {
  16: styles.size16,
  20: styles.size20,
  24: styles.size24,
};

const CHECKBOX_ICON_SIZE_MAP = {
  16: 12,
  20: 16,
  24: 20,
};

export const Checkbox: FC<TCheckbox> = (props) => {
  const {
    label,
    size = 20,
    checked,
    defaultChecked = false,
    disabled,
    id: propsId,
    className,
    onChange,
    ...inputProps
  } = props;

  const [innerChecked, setInnerChecked] = useState(defaultChecked);

  const generatedId = useId();

  const id = propsId ?? generatedId;
  const isControlled = checked !== undefined;
  const resolvedChecked = isControlled ? checked : innerChecked;

  const onChangeHandler: ChangeEventHandler<HTMLInputElement> = (event) => {
    if (!isControlled) {
      setInnerChecked(event.target.checked);
    }

    onChange?.(event);
  };

  return (
    <label
      className={clsx(styles.root, className, {
        [styles.disabled]: disabled,
      })}
      htmlFor={id}
    >
      <input
        {...inputProps}
        type='checkbox'
        className={styles.input}
        checked={resolvedChecked}
        disabled={disabled}
        id={id}
        onChange={onChangeHandler}
      />

      <span
        className={clsx(styles.checkbox, CHECKBOX_SIZE_CLASS_NAME_MAP[size], {
          [styles.checked]: resolvedChecked,
        })}
      >
        <Check
          size={CHECKBOX_ICON_SIZE_MAP[size]}
          className={styles.icon}
        />
      </span>

      {label && <Typography as='span'>{label}</Typography>}
    </label>
  );
};
