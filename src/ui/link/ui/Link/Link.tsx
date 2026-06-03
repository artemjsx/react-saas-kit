import { ComponentPropsWithoutRef, ReactNode, forwardRef, PropsWithChildren } from 'react';

import { clsx } from 'clsx';

import { Flex } from '../../../flex';

import styles from './Link.module.css';

type TLinkVariant = 'underline' | 'plain';

type TLinkColor = 'inherit' | 'primary' | 'secondary';

type TLink = {
  variant?: TLinkVariant;
  color?: TLinkColor;
  beforeSlot?: ReactNode;
  afterSlot?: ReactNode;
} & Required<Pick<ComponentPropsWithoutRef<'a'>, 'href'>> &
  Pick<ComponentPropsWithoutRef<'a'>, 'className'>;

const CLASS_NAME_VARIANT_MAP: { [key in TLinkVariant]: string } = {
  underline: styles.variantUnderline,
  plain: styles.variantPlain,
};

const CLASS_NAME_COLOR_MAP: { [key in TLinkColor]: string } = {
  inherit: styles.colorInherit,
  primary: styles.colorPrimary,
  secondary: styles.colorSecondary,
};

export const Link = forwardRef<HTMLAnchorElement, PropsWithChildren<TLink>>((props, ref) => {
  const { href, className, children, variant = 'underline', color = 'primary', beforeSlot, afterSlot } = props;

  const content = (
    <Flex
      as='span'
      gap={8}
      alignItems='center'
    >
      {beforeSlot && (
        <Flex
          as='span'
          className={styles.slot}
        >
          {beforeSlot}
        </Flex>
      )}

      <Flex as='span'>{children}</Flex>

      {afterSlot && (
        <Flex
          as='span'
          className={styles.slot}
        >
          {afterSlot}
        </Flex>
      )}
    </Flex>
  );

  const linkProps = {
    ref,
    href,
    className: clsx(styles.link, className, CLASS_NAME_VARIANT_MAP[variant], CLASS_NAME_COLOR_MAP[color]),
  };

  return <a {...linkProps}>{content}</a>;
});
