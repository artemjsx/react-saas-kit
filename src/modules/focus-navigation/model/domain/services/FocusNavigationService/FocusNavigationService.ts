import { FOCUS_NAVIGATION_FOCUSABLE_SELECTOR } from '../../../../constants';
import type { TFocusNavigationContext, TFocusNavigationScope } from '../../../../types';

type TFocusNavigationServiceData = {
  context: TFocusNavigationContext;
};

export class FocusNavigationService {
  readonly scopesRef: TFocusNavigationContext['scopesRef'];

  constructor(params: TFocusNavigationServiceData) {
    this.scopesRef = params.context.scopesRef;
  }

  registerScope = (params: { scope: TFocusNavigationScope; element: HTMLElement }): void => {
    const { scope, element } = params;

    this.scopesRef.current.set(scope.scopeId, {
      scope,
      element,
    });
  };

  unregisterScope = (params: { scopeId: string }): void => {
    const { scopeId } = params;

    this.scopesRef.current.delete(scopeId);
  };

  focusElement = (element: HTMLElement): void => {
    const focusTarget = this.resolveFocusableElement(element);

    if (!focusTarget) {
      return;
    }

    focusTarget.focus();
    this.selectInputValue({ element: focusTarget });
    focusTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  };

  private selectInputValue = (params: { element: HTMLElement }): void => {
    const { element } = params;

    if (!(element instanceof HTMLInputElement) && !(element instanceof HTMLTextAreaElement)) {
      return;
    }

    if (element.readOnly || element.disabled) {
      return;
    }

    window.requestAnimationFrame(() => {
      if (document.activeElement !== element) {
        return;
      }

      try {
        element.setSelectionRange(0, element.value.length);
      } catch {
        return;
      }
    });
  };

  private resolveFocusableElement = (element: HTMLElement): HTMLElement | null => {
    if (element.matches(FOCUS_NAVIGATION_FOCUSABLE_SELECTOR) && this.isEnabledFocusableElement(element)) {
      return element;
    }

    const focusableElement = element.querySelector<HTMLElement>(FOCUS_NAVIGATION_FOCUSABLE_SELECTOR);

    return focusableElement && this.isEnabledFocusableElement(focusableElement) ? focusableElement : null;
  };

  private isEnabledFocusableElement = (element: HTMLElement): boolean => {
    if (element.hasAttribute('disabled')) {
      return false;
    }

    return !element.getAttribute('aria-disabled') || element.getAttribute('aria-disabled') === 'false';
  };
}
