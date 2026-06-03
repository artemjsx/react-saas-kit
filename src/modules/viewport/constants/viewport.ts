import { TViewportState, EViewportRole } from '../types';
import { BREAKPOINTS } from './breakpoints';

export const BREAKPOINT_VIEWPORT_SIZE_MAP = {
  [EViewportRole.Tablet]: 768,
  [EViewportRole.Desktop]: 1024,
};

export const INITIAL_VIEWPORT_STATE: TViewportState = {
  role: EViewportRole.Mobile,
  isMobile: true,
  isTablet: false,
  isDesktop: false,
  breakpoint: 320,
  breakpoints: BREAKPOINTS,
  width: null,
  height: null,
  devicePixelRatio: 1,
  orientation: 'portrait',
};
