import { FC } from 'react';

import { type SortDirection } from '@tanstack/react-table';
import { clsx } from 'clsx';

import { Flex } from '../../../flex';
import { Typography } from '../../../typography';
import { withCell } from '../../lib';
import { TCell } from '../../types';

import styles from './HeadCell.module.css';

type THeadCell = {
  title?: string | null;
  sort?: {
    isSorted: boolean | SortDirection;
    onClick?: (event: unknown) => void;
  };
};

const HeadCellBase: FC<TCell<THeadCell>> = (props) => {
  const { className, title, typographyWeight = 600, typographyAlign, sort } = props;

  const isActive = ['asc', 'desc'].includes(sort?.isSorted as SortDirection);

  if (sort) {
    return (
      <button
        type='button'
        onClick={sort.onClick}
        className={clsx(styles.cell, styles.button, className, {
          [styles.active]: isActive,
        })}
      >
        <Flex
          gap={8}
          alignItems='center'
        >
          {title && (
            <Typography
              weight={typographyWeight}
              align={typographyAlign}
            >
              {title}
            </Typography>
          )}

          {isActive && (
            <Typography
              className={clsx(styles.icon, {
                [styles.asc]: sort.isSorted === 'asc',
              })}
            >
              ↓
            </Typography>
          )}
        </Flex>
      </button>
    );
  }

  return (
    <div className={clsx(styles.cell, className)}>
      {title && (
        <Typography
          weight={typographyWeight}
          align={typographyAlign}
        >
          {title}
        </Typography>
      )}
    </div>
  );
};

export const HeadCell = withCell(HeadCellBase);
