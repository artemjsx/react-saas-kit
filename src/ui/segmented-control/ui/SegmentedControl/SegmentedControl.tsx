import { ComponentPropsWithoutRef, FC, useState } from 'react';

import { clsx } from 'clsx';

import { Button } from '../../../button';
import { Flex } from '../../../flex';
import { Typography } from '../../../typography';

import styles from './SegmentedControl.module.css';

type TSegmentedControlOption = {
  label: string;
  value?: unknown;
  disabled?: boolean;
};

type TSegmentedControl = Pick<ComponentPropsWithoutRef<'ul'>, 'aria-label' | 'aria-labelledby' | 'className' | 'id'> & {
  options: readonly TSegmentedControlOption[];
  value?: number;
  defaultValue?: number;
  disabled?: boolean;
  backgroundColor?: 'primary' | 'secondary';
  onClick?: (params: { option: TSegmentedControlOption; index: number }) => void;
};

const CLASS_NAME_BACKGROUND_MAP = {
  primary: styles.backgroundColorPrimary,
  secondary: styles.backgroundColorSecondary,
};

export const SegmentedControl: FC<TSegmentedControl> = (props) => {
  const {
    options,
    value,
    defaultValue,
    disabled,
    className,
    onClick,
    backgroundColor = 'primary',
    ...rootProps
  } = props;

  const [innerValue, setInnerValue] = useState<number>(defaultValue ?? 0);

  const isControlled = value !== undefined;
  const selectedValue = isControlled ? value : innerValue;

  const onClickHandler = (params: { option: TSegmentedControlOption; index: number }) => {
    const { option, index } = params;

    if (disabled || option.disabled || index === selectedValue) {
      return;
    }

    if (!isControlled) {
      setInnerValue(index);
    }

    onClick?.({
      option,
      index,
    });
  };

  return (
    <Flex
      {...rootProps}
      className={clsx(styles.root, className, CLASS_NAME_BACKGROUND_MAP[backgroundColor])}
      as='ul'
      role='radiogroup'
      gap={8}
    >
      {options.map((option, index) => {
        const isActive = index === selectedValue;
        const isDisabled = Boolean(disabled || option.disabled);

        return (
          <li
            key={`${option.label}-${index}`}
            role='presentation'
          >
            <Button
              aria-checked={isActive}
              disabled={isDisabled}
              onClick={() => {
                onClickHandler({
                  option,
                  index,
                });
              }}
              role='radio'
              color={isActive ? 'primary' : 'secondary'}
            >
              <Typography as='span'>{option.label}</Typography>
            </Button>
          </li>
        );
      })}
    </Flex>
  );
};
