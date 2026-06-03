import { ComponentPropsWithoutRef, FC, PropsWithChildren } from 'react';

import { clsx } from 'clsx';

import styles from './SegmentedControlContent.module.css';

type TSegmentedControlContent = {
  index: number;
  activeIndex: number;
} & Pick<ComponentPropsWithoutRef<'div'>, 'className'>;

export const SegmentedControlContent: FC<PropsWithChildren<TSegmentedControlContent>> = (props) => {
  const { activeIndex, children, className, index } = props;

  const isActive = index === activeIndex;

  return (
    <div
      className={clsx(className, {
        [styles.hidden]: !isActive,
      })}
      hidden={!isActive}
    >
      {children}
    </div>
  );
};
