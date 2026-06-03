import type { FC } from 'react';

import { Flex, Typography, useBrandController, withInjectedComponent, type BrandController } from 'react-saas-kit';

import { clsx } from 'clsx';

import styles from './Header.module.css';

type THeader = {
  className?: string;
};

type TInjectedHeader = {
  brandController: BrandController;
};

const HeaderBase: FC<THeader & TInjectedHeader> = (props) => {
  const { brandController, className } = props;

  return (
    <header className={clsx(styles.header, className)}>
      <Flex
        alignItems='center'
        gap={12}
        aria-label={brandController.name}
      >
        <span
          className={styles.logoMark}
          aria-hidden='true'
        >
          <Typography
            as='span'
            color='inherit'
            size={14}
            weight={600}
          >
            {brandController.iconName}
          </Typography>
        </span>

        <Flex
          flexDirection='column'
          gap={4}
        >
          <Typography
            as='span'
            weight={600}
          >
            {brandController.name}
          </Typography>
          <Typography
            as='span'
            color='secondary'
            size={12}
          >
            {brandController.slogan}
          </Typography>
        </Flex>
      </Flex>
    </header>
  );
};

export const Header = withInjectedComponent<THeader, TInjectedHeader>(() => ({
  brandController: useBrandController(),
}))(HeaderBase);
