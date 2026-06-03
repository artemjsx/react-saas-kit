import { BREAKPOINTS } from '../../../modules';
import type { TBreakpoint } from '../../../modules';
import { TResponsiveValue } from '../types';

const isResponsiveValue = (value: TResponsiveValue): value is Partial<Record<TBreakpoint, number>> => {
  return value !== null && typeof value === 'object';
};

export const resolveColumnValue = (value: TResponsiveValue, breakpoint: TBreakpoint): number => {
  if (!isResponsiveValue(value)) {
    return value;
  }

  const index = BREAKPOINTS.indexOf(breakpoint);
  let previousValue: number | undefined;
  let nextValue: number | undefined;

  for (let i = 0; i < BREAKPOINTS.length; i += 1) {
    const currentBreakpoint = BREAKPOINTS[i];
    const breakpointValue = value[currentBreakpoint];

    if (breakpointValue === undefined) {
      continue;
    }

    if (i <= index) {
      previousValue = breakpointValue;
      continue;
    }

    nextValue = breakpointValue;
    break;
  }

  if (previousValue !== undefined) {
    return previousValue;
  }

  if (nextValue !== undefined) {
    return nextValue;
  }

  throw new Error(`Cannot resolve column value for breakpoint "${breakpoint}"`);
};
