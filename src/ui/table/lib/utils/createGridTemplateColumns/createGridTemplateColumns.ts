import { CSSProperties } from 'react';

type TCreateGridTemplateColumns = {
  columns: (number | undefined)[];
};

export const createGridTemplateColumns = (params: TCreateGridTemplateColumns): CSSProperties => {
  const { columns } = params;

  return {
    gridTemplateColumns: columns.map((size) => (size ? `${size}px` : '1fr')).join(' '),
  };
};
