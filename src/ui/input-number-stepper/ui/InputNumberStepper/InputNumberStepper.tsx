import { ChangeEvent, ComponentPropsWithoutRef, FC, useState } from 'react';

import { clsx } from 'clsx';

import { Flex } from '../../../flex';

import styles from './InputNumberStepper.module.css';

type TInputNumberStepper = {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  onChange?: (value: number) => void;
  onClickLeft?: (value: number) => void;
  onClickRight?: (value: number) => void;
} & Pick<ComponentPropsWithoutRef<'div'>, 'className'>;

export const InputNumberStepper: FC<TInputNumberStepper> = (props) => {
  const {
    className,
    value,
    defaultValue = 0,
    min,
    max,
    step = 1,
    disabled,
    onChange,
    onClickLeft,
    onClickRight,
  } = props;

  const [baseValue, setBaseValue] = useState(defaultValue);

  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : baseValue;
  const isMin = min !== undefined && currentValue <= min;
  const isMax = max !== undefined && currentValue >= max;

  const clamp = (value: number) => {
    if (min !== undefined) {
      value = Math.max(value, min);
    }

    if (max !== undefined) {
      value = Math.min(value, max);
    }

    return value;
  };

  const updateValue = (value: number, onClick?: (value: number) => void) => {
    const updatedValue = clamp(value);

    if (!isControlled) {
      setBaseValue(updatedValue);
    }

    if (onClick) {
      onClick(updatedValue);

      return;
    }

    onChange?.(updatedValue);
  };

  const onClickDecrementHandler = () => {
    if (disabled) {
      return;
    }

    updateValue(currentValue - step, onClickLeft);
  };

  const onClickIncrementHandler = () => {
    if (disabled) {
      return;
    }

    updateValue(currentValue + step, onClickRight);
  };

  const onChangeInputHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);

    if (Number.isNaN(val)) {
      updateValue(0);

      return;
    }

    updateValue(val);
  };

  return (
    <Flex
      className={clsx(styles.root, className)}
      alignItems='center'
      gap={4}
    >
      <button
        type='button'
        onClick={onClickDecrementHandler}
        disabled={disabled || isMin}
        className={clsx(styles.button, styles.decrement)}
      >
        -
      </button>

      <input
        type='number'
        value={currentValue}
        onChange={onChangeInputHandler}
        disabled={disabled}
        className={styles.input}
      />

      <button
        type='button'
        onClick={onClickIncrementHandler}
        disabled={disabled || isMax}
        className={clsx(styles.button, styles.increment)}
      >
        +
      </button>
    </Flex>
  );
};
