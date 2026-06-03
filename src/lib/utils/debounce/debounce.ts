type TDebouncedFunction<TParams extends unknown[]> = ((...params: TParams) => void) & {
  cancel: () => void;
};

export const debounce = <TParams extends unknown[]>(
  callback: (...params: TParams) => void,
  delay: number,
): TDebouncedFunction<TParams> => {
  let timerId: ReturnType<typeof setTimeout> | null = null;

  const debouncedCallback = (...params: TParams) => {
    if (timerId) {
      clearTimeout(timerId);
    }

    timerId = setTimeout(() => {
      timerId = null;
      callback(...params);
    }, delay);
  };

  debouncedCallback.cancel = () => {
    if (!timerId) {
      return;
    }

    clearTimeout(timerId);
    timerId = null;
  };

  return debouncedCallback;
};
