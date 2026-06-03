import { ComponentPropsWithoutRef, FC, PropsWithChildren } from 'react';

import { clsx } from 'clsx';

import { Typography } from '../../../typography';

import styles from './Chip.module.css';

type TChip = {
  size?: 4 | 8 | 12;
  variant?: 'contained' | 'outlined';
  color?: 'primary' | 'secondary';
} & Pick<ComponentPropsWithoutRef<'span'>, 'className'>;

const CLASS_NAME_SIZE_MAP = {
  4: styles.size4,
  8: styles.size8,
  12: styles.size12,
} as const;

const CLASS_NAME_VARIANT_MAP = {
  contained: styles.variantContained,
  outlined: styles.variantOutlined,
} as const;

const CLASS_NAME_COLOR_MAP = {
  primary: styles.colorPrimary,
  secondary: styles.colorSecondary,
} as const;

export const Chip: FC<PropsWithChildren<TChip>> = (props) => {
  const { className, children, size = 8, variant = 'contained', color = 'primary' } = props;

  return (
    <Typography
      as='span'
      className={clsx(
        styles.chip,
        className,
        CLASS_NAME_SIZE_MAP[size],
        CLASS_NAME_VARIANT_MAP[variant],
        CLASS_NAME_COLOR_MAP[color],
      )}
    >
      {children}
    </Typography>
  );
};
