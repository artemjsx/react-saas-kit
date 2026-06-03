import {
  ComponentPropsWithoutRef,
  MouseEvent,
  ReactNode,
  forwardRef,
  PropsWithChildren,
  Ref,
  useCallback,
} from 'react';

import { clsx } from 'clsx';

import { Link } from '../../../link';
import { Typography } from '../../../typography';

import styles from './Button.module.css';

const CLASS_NAME_SIZE_MAP = {
  32: styles.size32,
  40: styles.size40,
  48: styles.size48,
};

const CLASS_NAME_VARIANT_MAP = {
  contained: styles.variantContained,
  outlined: styles.variantOutlined,
  ghost: styles.variantGhost,
};

const CLASS_NAME_COLOR_MAP = {
  primary: styles.colorPrimary,
  secondary: styles.colorSecondary,
};

type TButton = {
  href?: string;
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  size?: 32 | 40 | 48;
  color?: 'primary' | 'secondary';
  variant?: 'contained' | 'outlined' | 'ghost';
  iconStart?: ReactNode;
  iconEnd?: ReactNode;
} & Pick<
  ComponentPropsWithoutRef<'button'>,
  'type' | 'id' | 'role' | 'aria-label' | 'aria-labelledby' | 'aria-checked' | 'disabled' | 'className' | 'tabIndex'
>;

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, PropsWithChildren<TButton>>((props, ref) => {
  const {
    href,
    onClick,
    className,
    size = 40,
    color = 'primary',
    variant = 'contained',
    type = 'button',
    disabled,
    children,
    iconStart,
    iconEnd,
    ...buttonProps
  } = props;

  const defaultProps = {
    disabled,
    ...buttonProps,
    className: clsx(
      styles.button,
      className,
      CLASS_NAME_COLOR_MAP[color],
      CLASS_NAME_SIZE_MAP[size],
      variant && CLASS_NAME_VARIANT_MAP[variant],
      disabled && styles.disabled,
    ),
  };

  const buttonInner = useCallback(
    () => (
      <>
        {iconStart}

        {children && <Typography as='span'>{children}</Typography>}

        {iconEnd}
      </>
    ),
    [children, iconEnd, iconStart],
  );

  if (href) {
    return (
      <Link
        ref={ref as Ref<HTMLAnchorElement>}
        href={href}
        color='inherit'
        variant='plain'
        {...defaultProps}
      >
        {buttonInner()}
      </Link>
    );
  }

  return (
    <button
      ref={ref as Ref<HTMLButtonElement>}
      onClick={onClick}
      type={type}
      {...defaultProps}
    >
      {buttonInner()}
    </button>
  );
});
