import { FOCUS_NAVIGATION_DATA_ATTRIBUTES } from '../../../../constants';
import type { TFocusNavigationScopeRecord } from '../../../../types';
import { FocusNavigationService } from '../../services';

type TFocusNavigationControllerData = {
  service: FocusNavigationService;
};

type TMoveByKey = {
  scopeId: string;
  currentElement: HTMLElement;
  key: string;
};

type TFocusNavigationItem = {
  element: HTMLElement;
  rowIndex: number;
  columnIndex: number;
};

export class FocusNavigationController {
  constructor(private readonly params: TFocusNavigationControllerData) {}

  getItemElementFromTarget = (params: { scopeId: string; target: EventTarget | null }): HTMLElement | null => {
    const { scopeId, target } = params;

    if (!(target instanceof HTMLElement)) {
      return null;
    }

    const itemElement = target.closest<HTMLElement>(this.createItemSelector({ scopeId }));

    return itemElement && this.isAvailableElement(itemElement) ? itemElement : null;
  };

  getNextElementByKey = (params: TMoveByKey): HTMLElement | null => {
    const { scopeId, currentElement, key } = params;

    const currentItem = this.findItemByElement({ scopeId, element: currentElement });

    if (!currentItem) {
      return null;
    }

    if (key === 'ArrowRight') {
      return this.getNextItemInRow({ scopeId, currentItem })?.element ?? null;
    }

    if (key === 'ArrowLeft') {
      return this.getPreviousItemInRow({ scopeId, currentItem })?.element ?? null;
    }

    if (key === 'ArrowDown') {
      return this.getItemInNearestRow({ scopeId, currentItem, direction: 1 })?.element ?? null;
    }

    if (key === 'ArrowUp') {
      return this.getItemInNearestRow({ scopeId, currentItem, direction: -1 })?.element ?? null;
    }

    if (key === 'Enter') {
      return this.getFirstItemInNextRow({ scopeId, currentItem })?.element ?? null;
    }

    return null;
  };

  getActionOnEnter = (params: { scopeId: string; key: string; currentElement: HTMLElement }): (() => void) | null => {
    const { scopeId, key, currentElement } = params;

    if (key !== 'Enter') {
      return null;
    }

    const currentItem = this.findItemByElement({ scopeId, element: currentElement });

    if (!currentItem || this.getFirstItemInNextRow({ scopeId, currentItem })) {
      return null;
    }

    return this.getScopeRecord({ scopeId })?.scope.actionOnEnter ?? null;
  };

  private getScopeRecord = (params: { scopeId: string }): TFocusNavigationScopeRecord | null => {
    const { scopeId } = params;

    return this.params.service.scopesRef.current.get(scopeId) ?? null;
  };

  private getScopeElement = (params: { scopeId: string }): HTMLElement | null => {
    return this.getScopeRecord(params)?.element ?? null;
  };

  private getItems = (params: { scopeId: string }): TFocusNavigationItem[] => {
    const { scopeId } = params;

    const scopeElement = this.getScopeElement({ scopeId });

    if (!scopeElement) {
      return [];
    }

    return Array.from(scopeElement.querySelectorAll<HTMLElement>(this.createItemSelector({ scopeId })))
      .filter((element) => {
        return (
          this.isAvailableElement(element) && Boolean(element.getAttribute(FOCUS_NAVIGATION_DATA_ATTRIBUTES.itemId))
        );
      })
      .map((element) => {
        const rowIndex = this.getNumberAttribute({
          element,
          attributeName: FOCUS_NAVIGATION_DATA_ATTRIBUTES.rowIndex,
        });
        const columnIndex = this.getNumberAttribute({
          element,
          attributeName: FOCUS_NAVIGATION_DATA_ATTRIBUTES.columnIndex,
        });

        if (rowIndex === null || columnIndex === null) {
          return null;
        }

        return {
          element,
          rowIndex,
          columnIndex,
        };
      })
      .filter((item): item is TFocusNavigationItem => Boolean(item));
  };

  private getNextItemInRow = (params: { scopeId: string; currentItem: TFocusNavigationItem }) => {
    const { scopeId, currentItem } = params;

    return this.getItemsInRow({ scopeId, rowIndex: currentItem.rowIndex })
      .filter((item) => item.columnIndex > currentItem.columnIndex)
      .sort(this.sortByColumnIndex)[0];
  };

  private getPreviousItemInRow = (params: { scopeId: string; currentItem: TFocusNavigationItem }) => {
    const { scopeId, currentItem } = params;

    const previousItems = this.getItemsInRow({ scopeId, rowIndex: currentItem.rowIndex })
      .filter((item) => item.columnIndex < currentItem.columnIndex)
      .sort(this.sortByColumnIndex);

    return previousItems[previousItems.length - 1];
  };

  private getItemInNearestRow = (params: { scopeId: string; currentItem: TFocusNavigationItem; direction: 1 | -1 }) => {
    const { scopeId, currentItem, direction } = params;

    const rowIndexes = Array.from(new Set(this.getItems({ scopeId }).map((item) => item.rowIndex))).sort(
      (firstIndex, secondIndex) => firstIndex - secondIndex,
    );
    const previousRowIndexes = rowIndexes.filter((rowIndex) => rowIndex < currentItem.rowIndex);
    const targetRowIndex =
      direction === 1
        ? rowIndexes.find((rowIndex) => rowIndex > currentItem.rowIndex)
        : previousRowIndexes[previousRowIndexes.length - 1];

    if (typeof targetRowIndex !== 'number') {
      return null;
    }

    return this.getItemsInRow({ scopeId, rowIndex: targetRowIndex }).find(
      (item) => item.columnIndex === currentItem.columnIndex,
    );
  };

  private getFirstItemInNextRow = (params: { scopeId: string; currentItem: TFocusNavigationItem }) => {
    const { scopeId, currentItem } = params;

    const nextRowIndex = Array.from(
      new Set(
        this.getItems({ scopeId })
          .map((item) => item.rowIndex)
          .filter((rowIndex) => rowIndex > currentItem.rowIndex),
      ),
    ).sort((firstIndex, secondIndex) => firstIndex - secondIndex)[0];

    if (typeof nextRowIndex !== 'number') {
      return null;
    }

    return this.getItemsInRow({ scopeId, rowIndex: nextRowIndex }).sort(this.sortByColumnIndex)[0];
  };

  private getItemsInRow = (params: { scopeId: string; rowIndex: number }) => {
    const { scopeId, rowIndex } = params;

    return this.getItems({ scopeId }).filter((item) => item.rowIndex === rowIndex);
  };

  private findItemByElement = (params: { scopeId: string; element: HTMLElement }) => {
    const { scopeId, element } = params;

    return this.getItems({ scopeId }).find((item) => item.element === element) ?? null;
  };

  private createItemSelector = (params: { scopeId: string }): string => {
    const { scopeId } = params;

    return `[${FOCUS_NAVIGATION_DATA_ATTRIBUTES.item}][${FOCUS_NAVIGATION_DATA_ATTRIBUTES.scopeId}="${scopeId}"]`;
  };

  private isEnabledFocusableElement = (element: HTMLElement): boolean => {
    if (element.hasAttribute('disabled')) {
      return false;
    }

    return !element.getAttribute('aria-disabled') || element.getAttribute('aria-disabled') === 'false';
  };

  private isAvailableElement = (element: HTMLElement): boolean => {
    if (element.getAttribute(FOCUS_NAVIGATION_DATA_ATTRIBUTES.disabled) === 'true') {
      return false;
    }

    if (!this.isEnabledFocusableElement(element)) {
      return false;
    }

    const style = window.getComputedStyle(element);

    return style.display !== 'none' && style.visibility !== 'hidden' && element.getClientRects().length > 0;
  };

  private getNumberAttribute = (params: { element: HTMLElement; attributeName: string }): number | null => {
    const { element, attributeName } = params;

    const attributeValue = element.getAttribute(attributeName);

    if (!attributeValue) {
      return null;
    }

    const numberValue = Number(attributeValue);

    return Number.isNaN(numberValue) ? null : numberValue;
  };

  private sortByColumnIndex = (firstItem: TFocusNavigationItem, secondItem: TFocusNavigationItem): number => {
    return firstItem.columnIndex - secondItem.columnIndex;
  };
}
