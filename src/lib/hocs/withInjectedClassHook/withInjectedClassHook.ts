import { useStableClass } from '@/hooks';

import { withInjectedHook } from '../withInjectedHook';

type TWithInjectedClassHookConstructor<TResult, TParams extends object> = new (params: TParams) => TResult;

export const withInjectedClassHook = <TProps extends object = {}, TParams extends object = {}, TResult = unknown>(
  resolve: (props: TProps) => TParams,
  ClassConstructor: TWithInjectedClassHookConstructor<TResult, TParams>,
) => {
  return withInjectedHook<TProps, TParams, TResult>(resolve, (params) => {
    return useStableClass(ClassConstructor, params);
  });
};
