import { ComponentPropsWithoutRef, forwardRef } from 'react';

import { clsx } from 'clsx';

import styles from './Hr.module.css';

type THr = Pick<ComponentPropsWithoutRef<'div'>, 'className'>;

export const Hr = forwardRef<HTMLDivElement, THr>((props, ref) => {
  const { className } = props;

  return (
    <div
      ref={ref}
      className={clsx(styles.hr, className)}
    />
  );
});
