import { Fragment } from 'react';

import { flexRender, type Header, type HeaderGroup } from '@tanstack/react-table';
import { clsx } from 'clsx';

import { HeadCell } from '../../../cell';
import { TTableRow, TTableColumn } from '../../types';
import { FlatRow } from '../rows';

import styles from './TableHeader.module.css';

type TTableHeaderCell<T extends TTableRow> = {
  header: Header<T, unknown>;
};

type TTableHeader<T extends TTableRow> = {
  headerGroups: HeaderGroup<T>[];
  needBorderTop: boolean;
};

const TableHeaderCell = <T extends TTableRow>(props: TTableHeaderCell<T>) => {
  const { header } = props;

  const columnDef: TTableColumn<T> = header.column.columnDef;
  const isSticky = columnDef.isSticky;

  const { alignItems, justifyContent, size } = columnDef?.meta?.headCell ?? {};

  const headerContent = flexRender(columnDef.header, header.getContext());

  if (typeof headerContent === 'string') {
    return (
      <HeadCell
        title={headerContent}
        alignItems={alignItems}
        justifyContent={justifyContent}
        size={size}
        isSticky={isSticky}
      />
    );
  }

  return <Fragment>{headerContent}</Fragment>;
};

export const TableHeader = <T extends TTableRow>(props: TTableHeader<T>) => {
  const { headerGroups, needBorderTop } = props;

  return headerGroups.map((headerGroup) => (
    <FlatRow
      className={clsx(styles.header, {
        [styles.borderTop]: needBorderTop,
      })}
      key={headerGroup.id}
      columns={headerGroup.headers.map((header) => header.column.columnDef.size)}
    >
      {headerGroup.headers.map((header) => (
        <TableHeaderCell
          key={header.id}
          header={header}
        />
      ))}
    </FlatRow>
  ));
};
