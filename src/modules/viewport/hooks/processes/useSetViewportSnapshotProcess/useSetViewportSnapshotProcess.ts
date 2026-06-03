import { useCallback } from 'react';

import { TViewportSnapshot } from '../../../types';
import { useViewportService } from '../../useViewportService';

export const useSetViewportSnapshotProcess = () => {
  const viewportService = useViewportService();

  const run = useCallback(
    (params: TViewportSnapshot) => {
      viewportService.setViewportState(params);
    },
    [viewportService],
  );

  return {
    run,
  };
};
