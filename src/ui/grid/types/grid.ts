import type { TBreakpoint } from '../../../modules';

export type TResponsiveValue = number | Partial<Record<TBreakpoint, number>>;
