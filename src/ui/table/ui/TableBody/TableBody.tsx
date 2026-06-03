import { Ref, RefCallback, useCallback, useRef } from 'react';

import { type Row as TReactTableRow, type Table as TReactTable } from '@tanstack/react-table';
import { type VirtualItem, type Virtualizer } from '@tanstack/react-virtual';

import { TTableRow } from '../../types';
import { FlatRow } from '../rows';

import styles from './TableBody.module.css';

type TTableBody<T extends TTableRow> = {
  table: TReactTable<T>;
  bodyRef: Ref<HTMLDivElement>;
  virtualizer: Virtualizer<HTMLDivElement, Element>;
  virtualItems: VirtualItem[];
  rowLength: number;
  infinityRef: RefCallback<HTMLElement>;
};

type TTableBodyRow<T extends TTableRow> = {
  row: TReactTableRow<T>;
  virtualizer: Virtualizer<HTMLDivElement, Element>;
  virtualRow: VirtualItem;
  rowLength: number;
  infinityRef: RefCallback<HTMLElement>;
};

const TableBodyRow = <T extends TTableRow>(props: TTableBodyRow<T>) => {
  const { row, virtualizer, virtualRow, rowLength, infinityRef } = props;

  const rowVirtualizerRef = useRef(virtualizer);

  rowVirtualizerRef.current = virtualizer;

  const setRowRef = useCallback(
    (element: HTMLDivElement | null) => {
      rowVirtualizerRef.current.measureElement(element);

      if (virtualRow.index === rowLength - 1) {
        infinityRef(element);
      }
    },
    [infinityRef, rowLength, virtualRow.index],
  );

  return (
    <div
      ref={setRowRef}
      data-index={virtualRow.index}
    >
      <FlatRow row={row} />
    </div>
  );
};

export const TableBody = <T extends TTableRow>(props: TTableBody<T>) => {
  const { table, bodyRef, virtualizer, virtualItems, rowLength, infinityRef } = props;

  const rows = table.getRowModel().rows;

  return (
    <div
      ref={bodyRef}
      className={styles.tableBody}
      style={{
        height: `${virtualizer.getTotalSize()}px`,
      }}
    >
      <div
        style={{
          transform: `translateY(${virtualItems[0]?.start ?? 0}px)`,
        }}
      >
        {virtualItems.map((virtualRow) => {
          const row = rows[virtualRow.index];

          if (!row) {
            return null;
          }

          return (
            <TableBodyRow
              key={row.id}
              row={row}
              virtualizer={virtualizer}
              virtualRow={virtualRow}
              rowLength={rowLength}
              infinityRef={infinityRef}
            />
          );
        })}
      </div>
    </div>
  );
};
