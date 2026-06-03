import {
  ElementType,
  HTMLAttributes,
  KeyboardEvent,
  PropsWithChildren,
  forwardRef,
  useCallback,
  useEffect,
  useRef,
} from 'react';

import { clsx } from 'clsx';

import { FOCUS_NAVIGATION_DATA_ATTRIBUTES } from '../../../constants';
import { useMoveFocusNavigationProcess, useRegisterFocusNavigationScopeProcess } from '../../../hooks';
import type { TFocusNavigationScope } from '../../../types';

import styles from './withFocusNavigationScope.module.css';

type TWithFocusNavigationScope = PropsWithChildren<
  HTMLAttributes<HTMLElement> & {
    focusNavigationScope: TFocusNavigationScope;
  }
>;

export const withFocusNavigationScope = (Component: ElementType) => {
  const FocusNavigationScopeComponent = forwardRef<HTMLElement, TWithFocusNavigationScope>((props, ref) => {
    const { focusNavigationScope, className, onKeyDownCapture, ...rest } = props;

    const elementRef = useRef<HTMLElement | null>(null);

    const { register, unregister } = useRegisterFocusNavigationScopeProcess();
    const { run: moveFocusNavigation } = useMoveFocusNavigationProcess();

    const setElementRef = useCallback(
      (element: HTMLElement | null) => {
        elementRef.current = element;

        if (typeof ref === 'function') {
          ref(element);

          return;
        }

        if (ref) {
          ref.current = element;
        }
      },
      [ref],
    );

    const onKeyDownCaptureHandler = useCallback(
      (event: KeyboardEvent<HTMLElement>) => {
        onKeyDownCapture?.(event);
        moveFocusNavigation({ scopeId: focusNavigationScope.scopeId, event });
      },
      [focusNavigationScope.scopeId, moveFocusNavigation, onKeyDownCapture],
    );

    useEffect(() => {
      const element = elementRef.current;

      if (!element) {
        return undefined;
      }

      register({
        scope: focusNavigationScope,
        element,
      });

      return () => {
        unregister({ scopeId: focusNavigationScope.scopeId });
      };
    }, [focusNavigationScope, register, unregister]);

    const focusNavigationScopeAttributes = {
      [FOCUS_NAVIGATION_DATA_ATTRIBUTES.scope]: '',
      [FOCUS_NAVIGATION_DATA_ATTRIBUTES.scopeId]: focusNavigationScope.scopeId,
    };

    return (
      <Component
        {...rest}
        ref={setElementRef}
        className={clsx(className, {
          [styles.scope]: focusNavigationScope.withFocusStyle,
        })}
        onKeyDownCapture={onKeyDownCaptureHandler}
        {...focusNavigationScopeAttributes}
      />
    );
  });

  FocusNavigationScopeComponent.displayName = 'FocusNavigationScopeComponent';

  return FocusNavigationScopeComponent;
};
