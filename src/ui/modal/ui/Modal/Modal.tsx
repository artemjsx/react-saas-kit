import { ComponentPropsWithoutRef, PropsWithChildren, type FC } from 'react';

import { clsx } from 'clsx';
import { X } from 'lucide-react';

import { Button } from '../../../button';
import { Overlay } from '../../../overlay';
import { Portal } from '../../../portal';

import styles from './Modal.module.css';

export type TModal = {
  isOpen: boolean;
  onClose?: () => void;
  size?: 440 | 600 | 800;
  isClosable?: boolean;
  classNameOverlay?: string;
} & Pick<ComponentPropsWithoutRef<'div'>, 'className' | 'aria-label' | 'aria-labelledby' | 'aria-describedby'>;

const CLASS_NAME_SIZE_MAP = {
  440: styles.size440,
  600: styles.size600,
  800: styles.size800,
};

export const Modal: FC<PropsWithChildren<TModal>> = (props) => {
  const {
    isOpen,
    children,
    className,
    classNameOverlay,
    onClose,
    size = 600,
    isClosable = true,
    ...modalProps
  } = props;

  if (!isOpen) {
    return null;
  }

  return (
    <Portal>
      <Overlay
        className={clsx(styles.overlay, classNameOverlay)}
        onClose={onClose}
      >
        <div
          className={clsx(styles.modal, className, CLASS_NAME_SIZE_MAP[size])}
          role='dialog'
          aria-modal
          {...modalProps}
        >
          {isClosable && (
            <Button
              className={styles.closeButton}
              variant='ghost'
              color='secondary'
              size={32}
              iconStart={<X size={16} />}
              aria-label='Закрыть модальное окно'
              onClick={onClose}
            />
          )}

          {children}
        </div>
      </Overlay>
    </Portal>
  );
};
