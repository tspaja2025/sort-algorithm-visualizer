import { useEffect, useRef } from "react";

export function useSortTimer(
  running: boolean,
  setSortTime: (n: number) => void,
  resetSortTime: () => void,
) {
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startRef = useRef<number | null>(null);
  const elapsedRef = useRef<number>(0);

  useEffect(() => {
    if (running) {
      if (startRef.current == null) {
        resetSortTime();
        startRef.current = Date.now();
        elapsedRef.current = 0;
      }
      timerRef.current = setInterval(() => {
        if (startRef.current != null) {
          const elapsed = Date.now() - startRef.current;
          elapsedRef.current = elapsed;
          setSortTime(elapsed);
        }
      }, 10);
      return () => {
        if (timerRef.current) clearInterval(timerRef.current);
        timerRef.current = null;
        startRef.current = null;
      };
    }
  }, [running, setSortTime, resetSortTime]);
}
