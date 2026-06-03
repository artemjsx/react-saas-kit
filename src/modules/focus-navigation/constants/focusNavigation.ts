export const FOCUS_NAVIGATION_DATA_ATTRIBUTES = {
  scope: 'data-focus-navigation-scope',
  scopeId: 'data-focus-navigation-scope-id',
  item: 'data-focus-navigation-item',
  itemId: 'data-focus-navigation-item-id',
  rowIndex: 'data-focus-navigation-row-index',
  columnIndex: 'data-focus-navigation-column-index',
  disabled: 'data-focus-navigation-disabled',
} as const;

export const FOCUS_NAVIGATION_FOCUSABLE_SELECTOR = [
  'input:not([disabled]):not([readonly])',
  'button:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled]):not([readonly])',
  'a[href]',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

export const FOCUS_NAVIGATION_KEYS_SET = new Set(['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp', 'Enter']);
