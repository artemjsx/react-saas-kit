import { ComponentPropsWithoutRef, ForwardedRef, Fragment, forwardRef, PropsWithChildren } from 'react';

import { flexRender, type Row as TReactTableRow } from '@tanstack/react-table';
import { clsx } from 'clsx';

import { createGridTemplateColumns } from '../../../lib';
import { TTableRow } from '../../../types';

import styles from './FlatRow.module.css';

type TFlatRow<T extends TTableRow> = {
  row?: TReactTableRow<T>;
  columns?: (number | undefined)[];
} & Pick<ComponentPropsWithoutRef<'div'>, 'className'>;

export const FlatRow = forwardRef(
  <T extends TTableRow>(props: PropsWithChildren<TFlatRow<T>>, ref: ForwardedRef<HTMLDivElement>) => {
    const { children, row, columns, className } = props;

    const gridColumns = row ? row.getVisibleCells().map((cell) => cell.column.columnDef.size) : columns;
    const style = gridColumns ? createGridTemplateColumns({ columns: gridColumns }) : undefined;

    return (
      <div
        ref={ref}
        style={style}
        className={clsx(styles.row, className)}
      >
        {row
          ? row.getVisibleCells().map((cell) => {
              return <Fragment key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</Fragment>;
            })
          : children}
      </div>
    );
  },
);
