import { ComponentPropsWithoutRef, CSSProperties, ElementType, forwardRef, PropsWithChildren, Ref } from 'react';

import { clsx } from 'clsx';

import styles from './Flex.module.css';

type TFlexSpace = 4 | 8 | 12 | 16 | 20 | 24 | 28 | 32 | 36 | 40 | 44 | 48 | 52;

type TFlexCSSProperties = Pick<
  CSSProperties,
  | 'flexDirection'
  | 'justifyContent'
  | 'alignItems'
  | 'alignContent'
  | 'flexWrap'
  | 'flexGrow'
  | 'flexShrink'
  | 'flexBasis'
  | 'flex'
  | 'rowGap'
  | 'columnGap'
  | 'alignSelf'
  | 'order'
>;

type TFlex = {
  isOverflowHidden?: boolean;
  as?: 'div' | 'ul' | 'span' | 'section' | 'header' | 'footer' | 'aside';
  gap?: TFlexSpace;
  padding?: TFlexSpace;
  paddingTop?: TFlexSpace;
  paddingBottom?: TFlexSpace;
  paddingLeft?: TFlexSpace;
  paddingRight?: TFlexSpace;
} & TFlexCSSProperties &
  Pick<
    ComponentPropsWithoutRef<'div'>,
    'aria-label' | 'aria-labelledby' | 'className' | 'id' | 'role' | 'onMouseDown' | 'onClick'
  >;

type TFlexElement = {
  ref?: Ref<HTMLElement>;
} & Pick<
  ComponentPropsWithoutRef<'div'>,
  'aria-label' | 'aria-labelledby' | 'className' | 'id' | 'role' | 'style' | 'onClick' | 'onMouseDown'
>;

export const Flex = forwardRef<HTMLElement, PropsWithChildren<TFlex>>((props, ref) => {
  const {
    children,
    className,
    as: Tag = 'div',
    isOverflowHidden,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledby,
    id,
    role,
    onClick,
    onMouseDown,
    ...style
  } = props;

  const FlexElement = Tag as ElementType<TFlexElement>;

  return (
    <FlexElement
      ref={ref}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledby}
      className={clsx(styles.flex, className, isOverflowHidden && styles.overflowHidden)}
      id={id}
      role={role}
      onClick={onClick}
      onMouseDown={onMouseDown}
      style={style}
    >
      {children}
    </FlexElement>
  );
});
