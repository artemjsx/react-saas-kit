import { FC } from 'react';

import { clsx } from 'clsx';
import { LoaderCircle } from 'lucide-react';

import styles from './Loader.module.css';

type TLoader = {
  isAbsolutePosition?: boolean;
};

export const Loader: FC<TLoader> = (props) => {
  const { isAbsolutePosition } = props;

  return (
    <LoaderCircle
      aria-label='Loading'
      size={48}
      className={clsx(styles.loader, isAbsolutePosition && styles.absolute)}
    />
  );
};
