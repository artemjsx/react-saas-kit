import { clsx } from 'clsx';

import type { TStorybookContainer } from '../../types';

import styles from './StorybookContainer.module.css';

export const StorybookContainer = (props: TStorybookContainer) => {
  const { children, className, gap = 16, width = 360 } = props;

  return (
    <div
      className={clsx(styles.container, className)}
      style={{ gap, width }}
    >
      {children}
    </div>
  );
};
