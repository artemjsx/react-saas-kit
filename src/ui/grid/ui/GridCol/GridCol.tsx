import { ComponentPropsWithoutRef, CSSProperties, PropsWithChildren, type FC } from 'react';

import { useViewportController } from '@/modules';

import { withInjectedComponent } from '@/lib/hocs';

import { TResponsiveValue } from '../../types';
import { resolveColumnValue } from '../../utils';

type TGridCol = {
  span?: TResponsiveValue;
  start?: TResponsiveValue;
  alignSelf?: CSSProperties['alignSelf'];
} & Pick<ComponentPropsWithoutRef<'div'>, 'className'>;

type TInjectedGridCol = {
  breakpoint: ReturnType<typeof useViewportController>['breakpoint'];
};

const GridColBase: FC<PropsWithChildren<TGridCol> & TInjectedGridCol> = (props) => {
  const { span = 1, start, alignSelf, children, breakpoint, className } = props;

  const spanResolved = resolveColumnValue(span, breakpoint);
  const startResolved = start !== undefined ? resolveColumnValue(start, breakpoint) : undefined;

  return (
    <div
      className={className}
      style={{
        position: 'relative',
        gridColumn: startResolved ? `${startResolved} / span ${spanResolved}` : `span ${spanResolved}`,
        alignSelf,
      }}
    >
      {children}
    </div>
  );
};

export const GridCol = withInjectedComponent<PropsWithChildren<TGridCol>, TInjectedGridCol>(() => {
  const viewportController = useViewportController();

  return {
    breakpoint: viewportController.breakpoint,
  };
})(GridColBase);
