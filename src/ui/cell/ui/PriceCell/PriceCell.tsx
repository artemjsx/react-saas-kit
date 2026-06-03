import { FC } from 'react';

import { clsx } from 'clsx';

import { useNumberController } from '@/modules';

import { withInjectedComponent } from '@/lib/hocs';

import { Flex } from '../../../flex';
import { Typography } from '../../../typography';
import { CURRENCY_SYMBOL_MAP } from '../../constants';
import { withCell } from '../../lib';
import { type ECurrencyCode, type TCell } from '../../types';

import styles from './PriceCell.module.css';

type TPriceCell = {
  price?: number | null;
  currencyCode?: ECurrencyCode;
  digits?: number;
  withNegativeColor?: boolean;
};

type TInjectedPriceCell = {
  numberController: ReturnType<typeof useNumberController>;
};

const PriceCellBase: FC<TCell<TPriceCell> & TInjectedPriceCell> = (props) => {
  const {
    className,
    currencyCode,
    price,
    typographyWeight = 400,
    digits,
    withNegativeColor = true,
    numberController,
  } = props;

  const isEmptyValue = typeof price !== 'number' && !price;

  if (isEmptyValue) {
    return <div className={clsx(styles.cell, className)} />;
  }

  const isNegative = price < 0 && withNegativeColor;
  const isZero = price === 0;
  const formattedPrice = numberController.formatFraction({
    number: price,
    digits: digits,
  });

  return (
    <Flex
      gap={8}
      alignItems='center'
      className={clsx(styles.cell, className, {
        [styles.negative]: isNegative,
        [styles.zero]: isZero,
      })}
    >
      <Typography weight={typographyWeight}>{formattedPrice}</Typography>

      {currencyCode && <Typography>{CURRENCY_SYMBOL_MAP[currencyCode]}</Typography>}
    </Flex>
  );
};

export const PriceCell = withCell(
  withInjectedComponent<TCell<TPriceCell>, TInjectedPriceCell>(() => ({
    numberController: useNumberController(),
  }))(PriceCellBase),
);
