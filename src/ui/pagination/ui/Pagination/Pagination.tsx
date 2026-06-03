import { ComponentPropsWithoutRef, FC } from 'react';

import { clsx } from 'clsx';
import { ChevronLeft, ChevronRight, Ellipsis } from 'lucide-react';

import { Button } from '../../../button';
import { Typography } from '../../../typography';

import styles from './Pagination.module.css';

type TPagination = {
  count: number;
  totalCount: number;
} & Pick<ComponentPropsWithoutRef<'div'>, 'className'>;

export const Pagination: FC<TPagination> = (props) => {
  const { count, totalCount, className } = props;

  return (
    <div className={clsx(styles.pagination, className)}>
      <ul className={styles.buttonsWrapper}>
        <li>
          <Button className={styles.button}>
            <ChevronLeft size={16} />
          </Button>
        </li>
        <li>
          <Button className={styles.button}>1</Button>
        </li>
        <li>
          <Button className={styles.button}>2</Button>
        </li>
        <li>
          <Button className={styles.button}>3</Button>
        </li>
        <li>
          <Button className={styles.button}>
            <Ellipsis size={16} />
          </Button>
        </li>
        <li>
          <Button className={styles.button}>8</Button>
        </li>
        <li>
          <Button className={styles.button}>
            <ChevronRight size={16} />
          </Button>
        </li>
      </ul>

      <Typography className={styles.count}>
        Показано {count} из {totalCount}
      </Typography>
    </div>
  );
};
