import { ComponentPropsWithoutRef } from 'react';

import { TTypographySize, TTypographyWeight, TTypographyAlign } from '../../typography';

export type TCellAlignItems = 'start' | 'center' | 'end';

export type TCellJustifyContent = 'start' | 'center' | 'end';

export type TCellSize = 24 | 32 | 40;

export type TCell<P = unknown> = {
  alignItems?: TCellAlignItems;
  justifyContent?: TCellJustifyContent;
  size?: TCellSize;
  typographyAlign?: TTypographyAlign;
  typographySize?: TTypographySize;
  typographyWeight?: TTypographyWeight;
  isSticky?: boolean;
} & Pick<ComponentPropsWithoutRef<'div'>, 'className'> &
  P;
