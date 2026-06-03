import { useRef } from 'react';

import { useVirtualizer } from '@tanstack/react-virtual';

const ROW_SIZE = 45;

const disableScrollPositionAdjustment = () => false;

type TUseTableVirtualization = {
  rows: Array<{
    id: string;
  }>;
};

export const useTableVirtualization = (params: TUseTableVirtualization) => {
  const { rows } = params;

  const scrollElementRef = useRef<HTMLDivElement | null>(null);
  const tableBodyRef = useRef<HTMLDivElement | null>(null);
  const rowsRef = useRef(rows);
  const getItemKeyRef = useRef((index: number) => rowsRef.current[index]?.id ?? index);

  rowsRef.current = rows;

  const virtualizer = useVirtualizer({
    count: rows.length,
    estimateSize: () => ROW_SIZE,
    getItemKey: getItemKeyRef.current,
    getScrollElement: () => scrollElementRef.current,
    overscan: 5,
    useAnimationFrameWithResizeObserver: true,
  });

  virtualizer.shouldAdjustScrollPositionOnItemSizeChange = disableScrollPositionAdjustment;

  return {
    bodyRef: tableBodyRef,
    scrollElementRef,
    virtualizer,
    virtualItems: virtualizer.getVirtualItems(),
  };
};
