import { ComponentType, FC } from 'react';

export type TWithInjectedComponentResolve<TProps extends object, TInjectedProps extends object> = (
  props: TProps,
) => TInjectedProps;

const getComponentName = <TProps extends object>(Component: ComponentType<TProps>) => {
  return Component.displayName ?? Component.name ?? 'Component';
};

export const withInjectedComponent = <TProps extends object = {}, TInjectedProps extends object = {}>(
  resolve: TWithInjectedComponentResolve<TProps, TInjectedProps>,
) => {
  return <TComponentProps extends TProps & TInjectedProps>(Component: ComponentType<TComponentProps>): FC<TProps> => {
    const WithInjectedComponent: FC<TProps> = (props) => {
      const injectedProps = resolve(props);
      const componentProps = {
        ...props,
        ...injectedProps,
      } as TComponentProps;

      return <Component {...componentProps} />;
    };

    WithInjectedComponent.displayName = `withInjectedComponent(${getComponentName(Component)})`;

    return WithInjectedComponent;
  };
};
