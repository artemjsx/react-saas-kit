import { ComponentPropsWithoutRef, PropsWithChildren, forwardRef } from 'react';

import { clsx } from 'clsx';

import styles from './Section.module.css';

type TSectionTag = 'section' | 'div';

type TSectionSize = 0 | 4 | 8 | 12 | 16 | 20 | 24;

type TSectionBorderRadius = 0 | 4 | 8 | 12 | 16 | 20 | 24;

type TSectionVariant = 'primary' | 'secondary' | 'error' | 'success';

const CLASS_NAME_SIZE_MAP: { [key in TSectionSize]: string } = {
  0: styles.size0,
  4: styles.size4,
  8: styles.size8,
  12: styles.size12,
  16: styles.size16,
  20: styles.size20,
  24: styles.size24,
};

const CLASS_NAME_BORDER_RADIUS_MAP: { [key in TSectionBorderRadius]: string } = {
  0: styles.borderRadius0,
  4: styles.borderRadius4,
  8: styles.borderRadius8,
  12: styles.borderRadius12,
  16: styles.borderRadius16,
  20: styles.borderRadius20,
  24: styles.borderRadius24,
};

const CLASS_NAME_VARIANT_MAP: { [key in TSectionVariant]: string } = {
  primary: styles.variantPrimary,
  secondary: styles.variantSecondary,
  error: styles.variantError,
  success: styles.variantSuccess,
};

type TSection = {
  as?: TSectionTag;
  size?: TSectionSize;
  borderRadius?: TSectionBorderRadius;
  variant?: TSectionVariant;
} & Pick<ComponentPropsWithoutRef<'div'>, 'className'>;

export const Section = forwardRef<HTMLDivElement, PropsWithChildren<TSection>>((props, ref) => {
  const { children, as: Tag = 'div', size = 16, variant = 'primary', borderRadius = 24, className } = props;

  return (
    <Tag
      ref={ref}
      className={clsx(
        styles.section,
        className,
        CLASS_NAME_SIZE_MAP[size],
        CLASS_NAME_VARIANT_MAP[variant],
        CLASS_NAME_BORDER_RADIUS_MAP[borderRadius],
      )}
    >
      {children}
    </Tag>
  );
});
