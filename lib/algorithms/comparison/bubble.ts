import type { SortGenerator } from "../types";

export function* bubbleSort(arr: number[]): SortGenerator {
  const n = arr.length;
  if (n <= 1) return;

  let lastUnsorted = n - 1;
  let pass = 0;

  while (lastUnsorted > 0) {
    pass++;
    let lastSwap = 0;

    for (let i = 0; i < lastUnsorted; i++) {
      yield {
        access: [i, i + 1],
        comparison: [i, i + 1],
        stats: { pass, lastUnsorted },
      };
      if (arr[i] > arr[i + 1]) {
        [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
        lastSwap = i;
      }
    }

    // No swaps => already sorted
    if (lastSwap === 0) break;
    lastUnsorted = lastSwap;
  }
}
