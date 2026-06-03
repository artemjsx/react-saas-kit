import { ComponentPropsWithoutRef, ElementType, PropsWithChildren, Ref, forwardRef } from 'react';

import { clsx } from 'clsx';

import {
  TTypographyWeight,
  TTypographyTag,
  TTypographySize,
  TTypographyAlign,
  TTypographyColor,
  TTypography,
} from '../../types';

import styles from './Typography.module.css';

const CLASS_NAME_SIZE_MAP: { [key in TTypographySize]: string } = {
  12: styles.size12,
  14: styles.size14,
  16: styles.size16,
  18: styles.size18,
  20: styles.size20,
  24: styles.size24,
  32: styles.size32,
  48: styles.size48,
};

const CLASS_NAME_ALIGN_MAP: { [key in TTypographyAlign]: string } = {
  left: styles.alignLeft,
  center: styles.alignCenter,
  right: styles.alignRight,
};

const TAG_SIZE_ADAPTER_MAP: { [key in TTypographyTag]: TTypographySize } = {
  h1: 32,
  h2: 24,
  h3: 20,
  h4: 16,
  h5: 14,
  h6: 12,
  p: 16,
  label: 16,
  span: 16,
};

const CLASS_NAME_WEIGHT_MAP: { [key in TTypographyWeight]: string } = {
  300: styles.weightThin,
  400: styles.weightNormal,
  600: styles.weightMedium,
  800: styles.weightBold,
};

const CLASS_NAME_COLOR_MAP: { [key in TTypographyColor]: string } = {
  inherit: styles.colorInherit,
  primary: styles.colorPrimary,
  brand: styles.colorBrand,
  secondary: styles.colorSecondary,
  error: styles.colorError,
  success: styles.colorSuccess,
};

const WEIGHT_ADAPTER_MAP: { [key in TTypographyTag]: TTypographyWeight } = {
  h1: 600,
  h2: 600,
  h3: 600,
  h4: 600,
  h5: 600,
  h6: 600,
  p: 400,
  label: 400,
  span: 400,
};

export const Typography = forwardRef<HTMLElement, PropsWithChildren<TTypography>>((props, ref) => {
  const { children, as: Tag = 'p', size, className, weight, align = 'left', color = 'inherit', id } = props;

  const TypographyElement = Tag as ElementType<
    {
      ref?: Ref<HTMLElement>;
    } & Pick<ComponentPropsWithoutRef<'div'>, 'className' | 'id' | 'title'>
  >;

  const title = typeof children === 'string' ? children : undefined;

  return (
    <TypographyElement
      id={id}
      ref={ref}
      className={clsx(
        styles.typography,
        className,
        CLASS_NAME_SIZE_MAP[size ?? TAG_SIZE_ADAPTER_MAP[Tag]],
        CLASS_NAME_WEIGHT_MAP[weight ?? WEIGHT_ADAPTER_MAP[Tag]],
        CLASS_NAME_COLOR_MAP[color],
        CLASS_NAME_ALIGN_MAP[align],
      )}
      title={title}
    >
      {children}
    </TypographyElement>
  );
});
