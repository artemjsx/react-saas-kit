import { BREAKPOINTS } from '../../../constants';
import { TBreakpoint } from '../../../types';

export const getBreakpointByWidth = (width: number): TBreakpoint => {
  for (let index = BREAKPOINTS.length - 1; index >= 0; index -= 1) {
    const breakpoint = BREAKPOINTS[index];

    if (width >= breakpoint) {
      return breakpoint;
    }
  }

  return BREAKPOINTS[0];
};
