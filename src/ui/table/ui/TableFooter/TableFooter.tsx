import { Fragment } from 'react';

import { flexRender, type HeaderGroup } from '@tanstack/react-table';

import { Cell } from '../../../cell';
import { TTableRow, TTableColumn } from '../../types';
import { FlatRow } from '../rows';

import styles from './TableFooter.module.css';

type TTableFooter<T extends TTableRow> = {
  footerGroups: HeaderGroup<T>[];
};

export const TableFooter = <T extends TTableRow>(props: TTableFooter<T>) => {
  const { footerGroups } = props;

  return footerGroups.map((footerGroup) => (
    <FlatRow
      className={styles.footer}
      key={footerGroup.id}
      columns={footerGroup.headers.map((header) => header.column.columnDef.size)}
    >
      {footerGroup.headers.map((footer) => {
        const columnDef: TTableColumn<T> = footer.column.columnDef;
        const isSticky = columnDef.isSticky;

        const { alignItems, justifyContent, size } = columnDef?.meta?.footerCell ?? {};

        const footerContent = flexRender(columnDef.footer, footer.getContext());

        if (typeof footerContent === 'string') {
          return (
            <Cell
              key={footer.id}
              alignItems={alignItems}
              justifyContent={justifyContent}
              size={size}
              isSticky={isSticky}
            >
              {footerContent}
            </Cell>
          );
        }

        if (!footerContent) {
          return (
            <Cell
              key={footer.id}
              alignItems={alignItems}
              justifyContent={justifyContent}
              size={size}
              isSticky={isSticky}
            />
          );
        }

        return <Fragment key={footer.id}>{footerContent}</Fragment>;
      })}
    </FlatRow>
  ));
};
