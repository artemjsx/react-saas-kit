import { ComponentPropsWithoutRef, forwardRef, PropsWithChildren } from 'react';

import { clsx } from 'clsx';

import styles from './Scrolltainer.module.css';

type TScrolltainer = Pick<ComponentPropsWithoutRef<'div'>, 'className'>;

export const Scrolltainer = forwardRef<HTMLDivElement, PropsWithChildren<TScrolltainer>>((props, ref) => {
  const { children, className } = props;

  return (
    <div
      ref={ref}
      className={clsx(styles.scrolltainer, className)}
    >
      {children}
    </div>
  );
});
