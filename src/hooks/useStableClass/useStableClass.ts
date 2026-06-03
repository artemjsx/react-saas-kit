import { DependencyList, useMemo } from 'react';

type TUseStableClassConstructor<TResult, TParams extends object> = new (params: TParams) => TResult;

export const useStableClass = <TResult, TParams extends object>(
  ClassConstructor: TUseStableClassConstructor<TResult, TParams>,
  params: TParams,
  deps: DependencyList = Object.values(params),
) => {
  return useMemo(() => new ClassConstructor(params), deps);
};
