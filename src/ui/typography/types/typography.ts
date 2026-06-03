import { ComponentPropsWithoutRef } from 'react';

export type TTypographyWeight = 300 | 400 | 600 | 800;

export type TTypographyTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'span' | 'p' | 'label';

export type TTypographyAlign = 'left' | 'center' | 'right';

export type TTypographySize = 12 | 14 | 16 | 18 | 20 | 24 | 32 | 48;

export type TTypographyColor = 'inherit' | 'brand' | 'primary' | 'secondary' | 'error' | 'success';

export type TTypography = {
  as?: TTypographyTag;
  size?: TTypographySize;
  weight?: TTypographyWeight;
  align?: TTypographyAlign;
  color?: TTypographyColor;
} & Pick<ComponentPropsWithoutRef<'div'>, 'id' | 'className'>;
