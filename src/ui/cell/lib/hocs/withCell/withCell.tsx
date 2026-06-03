import { ComponentType } from 'react';

import { clsx } from 'clsx';

import { TCell, TCellAlignItems, TCellJustifyContent, TCellSize } from '../../../types';

import styles from './withCell.module.css';

const CLASS_NAME_ALIGN_ITEMS_MAP: {
  [key in TCellAlignItems]: string;
} = {
  start: styles.alignItemsStart,
  center: styles.alignItemsCenter,
  end: styles.alignItemsEnd,
};

const CLASS_NAME_JUSTIFY_CONTENT_MAP: {
  [key in TCellJustifyContent]: string;
} = {
  start: styles.justifyContentStart,
  center: styles.justifyContentCenter,
  end: styles.justifyContentEnd,
};

const CLASS_NAME_SIZE_MAP: {
  [key in TCellSize]: string;
} = {
  24: styles.size24,
  32: styles.size32,
  40: styles.size40,
};

export const withCell = <P extends TCell>(Component: ComponentType<P>) => {
  return function (props: P) {
    const { alignItems = 'center', justifyContent = 'start', size = 32, className, isSticky } = props;

    return (
      <Component
        {...props}
        className={clsx(
          className,
          styles.cell,
          CLASS_NAME_ALIGN_ITEMS_MAP[alignItems],
          CLASS_NAME_SIZE_MAP[size],
          CLASS_NAME_JUSTIFY_CONTENT_MAP[justifyContent],
          {
            [styles.sticky]: isSticky,
          },
        )}
      />
    );
  };
};
