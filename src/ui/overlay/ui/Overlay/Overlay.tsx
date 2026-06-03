import { ComponentPropsWithoutRef, MouseEvent, PropsWithChildren, type FC } from 'react';

import { clsx } from 'clsx';

import styles from './Overlay.module.css';

type TOverlay = {
  onClose?: () => void;
} & Pick<ComponentPropsWithoutRef<'div'>, 'className' | 'style'>;

export const Overlay: FC<PropsWithChildren<TOverlay>> = (props) => {
  const { children, className, onClose, style } = props;

  const onClickHandler = (event: MouseEvent<HTMLDivElement>) => {
    if (event.currentTarget !== event.target) {
      return;
    }

    onClose?.();
  };

  return (
    <div
      className={clsx(styles.overlay, className)}
      role='presentation'
      style={style}
      onClick={onClickHandler}
    >
      {children}
    </div>
  );
};
