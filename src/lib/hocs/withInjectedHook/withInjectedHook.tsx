export type TWithInjectedHookResolve<TProps extends object, TInjectedProps extends object> = (
  props: TProps,
) => TInjectedProps;

export type TWithInjectedHookBuild<TProps extends object, TInjectedProps extends object, TResult> = (
  params: TProps & TInjectedProps,
) => TResult;

export const withInjectedHook = <TProps extends object = {}, TInjectedProps extends object = {}, TResult = unknown>(
  resolve: TWithInjectedHookResolve<TProps, TInjectedProps>,
  build: TWithInjectedHookBuild<TProps, TInjectedProps, TResult>,
) => {
  return (props?: TProps): TResult => {
    const safeProps = (props ?? {}) as TProps;

    return build({
      ...safeProps,
      ...resolve(safeProps),
    });
  };
};
