import { FC, HTMLAttributes, PropsWithChildren } from 'react';

import { clsx } from 'clsx';

import { useFocusNavigationItemAttributes } from '../../hooks';
import type { TFocusNavigationItemAttributes } from '../../types';

import styles from './FocusNavigationItem.module.css';

type TFocusNavigationItem = PropsWithChildren<
  TFocusNavigationItemAttributes & Pick<HTMLAttributes<HTMLDivElement>, 'className' | 'style'>
>;

export const FocusNavigationItem: FC<TFocusNavigationItem> = (props) => {
  const { children, className, style, ...attributeParams } = props;

  const attributes = useFocusNavigationItemAttributes(attributeParams);

  return (
    <div
      {...attributes}
      className={clsx(styles.item, className)}
      style={style}
    >
      {children}
    </div>
  );
};
