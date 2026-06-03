import { FC } from 'react';

import { clsx } from 'clsx';

import { Flex } from '../../../flex';
import { Typography } from '../../../typography';
import { withCell } from '../../lib';
import { TCell } from '../../types';

import styles from './TextCell.module.css';

type TTextCell = {
  title?: string | number | null;
  description?: string | null;
  noWrap?: boolean;
};

const TextCellBase: FC<TCell<TTextCell>> = (props) => {
  const { className, title, description, typographySize, typographyWeight = 400, noWrap = true } = props;

  const canShowDescription = Boolean(title && description);
  const canShowTitle = noWrap && (title || description);

  return (
    <div
      className={clsx(styles.cell, className)}
      title={canShowTitle ? `${title ?? ''} ${description ?? ''}` : undefined}
    >
      <Flex
        flexDirection='column'
        className={styles.textWrapper}
      >
        {['string', 'number'].includes(typeof title) && (
          <Typography
            className={clsx({
              [styles.noWrap]: noWrap,
            })}
            weight={typographyWeight}
            size={typographySize}
          >
            {title}
          </Typography>
        )}

        {canShowDescription && (
          <Typography
            className={clsx(styles.description, {
              [styles.noWrap]: noWrap,
            })}
            size={12}
          >
            {description}
          </Typography>
        )}
      </Flex>
    </div>
  );
};

export const TextCell = withCell(TextCellBase);
