import { KeyboardEvent, useCallback } from 'react';

import { FOCUS_NAVIGATION_KEYS_SET } from '../../../constants';
import { useFocusNavigationController } from '../../useFocusNavigationController';
import { useFocusNavigationService } from '../../useFocusNavigationService';

export const useMoveFocusNavigationProcess = () => {
  const focusNavigationController = useFocusNavigationController();
  const focusNavigationService = useFocusNavigationService();

  const run = useCallback(
    (params: { scopeId: string; event: KeyboardEvent<HTMLElement> }) => {
      const { scopeId, event } = params;

      if (
        !FOCUS_NAVIGATION_KEYS_SET.has(event.key) ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        event.defaultPrevented
      ) {
        return;
      }

      const currentItemElement = focusNavigationController.getItemElementFromTarget({
        scopeId,
        target: event.target,
      });

      if (!currentItemElement) {
        return;
      }

      const nextElement = focusNavigationController.getNextElementByKey({
        scopeId,
        currentElement: currentItemElement,
        key: event.key,
      });

      if (nextElement) {
        event.preventDefault();
        focusNavigationService.focusElement(nextElement);

        return;
      }

      const actionOnEnter = focusNavigationController.getActionOnEnter({
        scopeId,
        key: event.key,
        currentElement: currentItemElement,
      });

      if (!actionOnEnter) {
        return;
      }

      event.preventDefault();
      actionOnEnter();
    },
    [focusNavigationController, focusNavigationService],
  );

  return {
    run,
  };
};
