import { FC, PropsWithChildren } from 'react';

import { createPortal } from 'react-dom';

type TPortal = {
  target?: HTMLElement | null;
};

export const Portal: FC<PropsWithChildren<TPortal>> = ({ target, children }) => {
  return createPortal(children, target ?? document.body);
};
