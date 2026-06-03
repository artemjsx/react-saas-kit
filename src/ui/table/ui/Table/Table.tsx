import { Scrolltainer } from '../../../containers/scrolltainer';
import { Flex } from '../../../flex';
import { useInfinityScroll, useTable, useTableVirtualization } from '../../hooks';
import { TTable, TTableRow } from '../../types';
import { TableBody } from '../TableBody';
import { TableFooter } from '../TableFooter';
import { TableHeader } from '../TableHeader';

import styles from './Table.module.css';

export const Table = <T extends TTableRow>(props: TTable<T>) => {
  const { columns, data, meta, onScroll, needBorderTop = true } = props;

  const { table } = useTable<T>({ columns, data, meta });

  const rows = table.getRowModel().rows;
  const { bodyRef, scrollElementRef, virtualizer, virtualItems } = useTableVirtualization({ rows });

  const infinityRef = useInfinityScroll({ onScroll });

  const isEmptyData = !data.length;

  return (
    <Scrolltainer ref={scrollElementRef}>
      <Flex
        flexDirection='column'
        className={styles.table}
      >
        <TableHeader
          headerGroups={table.getHeaderGroups()}
          needBorderTop={needBorderTop}
        />
        <TableBody
          table={table}
          bodyRef={bodyRef}
          virtualizer={virtualizer}
          virtualItems={virtualItems}
          rowLength={rows.length}
          infinityRef={infinityRef}
        />
        {!isEmptyData && <TableFooter footerGroups={table.getFooterGroups()} />}
      </Flex>
    </Scrolltainer>
  );
};
