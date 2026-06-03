import { getCoreRowModel, useReactTable } from '@tanstack/react-table';

import { TTable, TTableRow } from '../../types';

export const useTable = <T extends TTableRow>(props: TTable<T>) => {
  const { columns, data, meta } = props;

  const table = useReactTable<T>({
    meta,
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
    getRowId: ({ id }) => id,
  });

  return {
    table,
  };
};
