import { Dispatch, SetStateAction } from 'react';

import { TBreakpoint } from './breakpoints';

export enum EViewportRole {
  Mobile = 'mobile',
  Tablet = 'tablet',
  Desktop = 'desktop',
}

export type TViewportOrientation = 'portrait' | 'landscape';

export type TViewportState = {
  role: EViewportRole;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  breakpoint: TBreakpoint;
  breakpoints: TBreakpoint[];
  width: number | null;
  height: number | null;
  devicePixelRatio: number;
  orientation: TViewportOrientation;
};

export type TViewportSnapshot = {
  width: number;
  height: number;
  devicePixelRatio: number;
};

export type TSetViewportState = Dispatch<SetStateAction<TViewportState>>;

export type TViewportContext = {
  viewportState: TViewportState;
  setViewportState: TSetViewportState;
};
