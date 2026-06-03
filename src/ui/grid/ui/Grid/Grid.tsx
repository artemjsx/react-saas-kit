import { ComponentPropsWithoutRef, CSSProperties, PropsWithChildren, type FC } from 'react';

import { clsx } from 'clsx';

import styles from './Grid.module.css';

type TGrid = {
  columns?: number;
  gap?: number;
  alignItems?: CSSProperties['alignItems'];
  justifyItems?: CSSProperties['justifyItems'];
} & Pick<ComponentPropsWithoutRef<'div'>, 'className' | 'style'>;

export const Grid: FC<PropsWithChildren<TGrid>> = (props) => {
  const {
    children,
    alignItems = 'stretch',
    justifyItems = 'stretch',
    columns = 12,
    gap = 16,
    className,
    style,
  } = props;

  return (
    <div
      className={clsx(styles.gridContainer, className)}
      style={{
        gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
        gap,
        alignItems,
        justifyItems,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
