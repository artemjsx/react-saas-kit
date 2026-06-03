import type { FC } from 'react';

import { Typography, useBrandController, withInjectedComponent, type BrandController } from 'react-saas-kit';

import { clsx } from 'clsx';

import styles from './Footer.module.css';

type TFooter = {
  className?: string;
};

type TInjectedFooter = {
  brandController: BrandController;
};

const FooterBase: FC<TFooter & TInjectedFooter> = (props) => {
  const { brandController, className } = props;

  return (
    <footer className={clsx(styles.footer, className)}>
      <Typography
        as='span'
        color='secondary'
        size={14}
      >
        {brandController.copyright}
      </Typography>
    </footer>
  );
};

export const Footer = withInjectedComponent<TFooter, TInjectedFooter>(() => ({
  brandController: useBrandController(),
}))(FooterBase);
