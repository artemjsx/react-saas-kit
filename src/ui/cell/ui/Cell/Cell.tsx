import { FC, PropsWithChildren } from 'react';

import { withCell } from '../../lib';
import { TCell } from '../../types';

const CellBase: FC<PropsWithChildren<TCell>> = (props) => {
  const { className, children } = props;

  return <div className={className}>{children}</div>;
};

export const Cell = withCell(CellBase);
