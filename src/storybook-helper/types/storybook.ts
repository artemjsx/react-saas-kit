import type { CSSProperties, PropsWithChildren } from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';

export type TStorybookMeta<TComponentOrArgs> = Meta<TComponentOrArgs>;

export type TStorybookStory<TMetaOrComponentOrArgs> = StoryObj<TMetaOrComponentOrArgs>;

export type TCreateMeta<TComponentOrArgs> = TStorybookMeta<TComponentOrArgs>;

export type TStorybookContainer = PropsWithChildren<{
  className?: string;
  gap?: CSSProperties['gap'];
  width?: CSSProperties['width'];
}>;
