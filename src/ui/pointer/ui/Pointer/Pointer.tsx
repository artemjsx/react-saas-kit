import { ComponentPropsWithoutRef, FC } from 'react';

import { clsx } from 'clsx';

import styles from './Pointer.module.css';

const CLASS_NAME_SIZE_MAP = {
  4: styles.size4,
  8: styles.size8,
  12: styles.size12,
};

type TPointer = {
  size?: 4 | 8 | 12;
} & Pick<ComponentPropsWithoutRef<'span'>, 'className'>;

export const Pointer: FC<TPointer> = (props) => {
  const { className, size = 8 } = props;

  return <span className={clsx(styles.pointer, CLASS_NAME_SIZE_MAP[size], className)} />;
};
