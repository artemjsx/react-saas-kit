import { type ColumnDef } from '@tanstack/react-table';

import { TCell } from '../../cell';

export type TTableRow = {
  id: string;
};

export type TColumnMeta = {
  headCell?: TCell;
  footerCell?: TCell;
};

export type TTableColumn<T extends TTableRow> = ColumnDef<T, unknown> & {
  meta?: TColumnMeta;
  isSticky?: boolean;
};

export type TTable<T extends TTableRow> = {
  columns: TTableColumn<T>[];
  data: T[];
  onScroll?: () => void;
  meta?: {
    [key: string]: unknown;
  };
  needBorderTop?: boolean;
};
