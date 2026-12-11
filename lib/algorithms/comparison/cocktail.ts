import type { SortGenerator } from "../types";

export function* cocktailSort(arr: number[]): SortGenerator {
  let start = 0;
  let end = arr.length - 1;

  while (start < end) {
    let lastSwap = start;
    for (let i = start; i < end; i++) {
      yield { access: [i, i + 1], comparison: [i, i + 1] };
      if (arr[i] > arr[i + 1]) {
        [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
        lastSwap = i;
      }
    }
    end = lastSwap;
    if (start >= end) break;

    lastSwap = end;
    for (let i = end; i > start; i--) {
      yield { access: [i, i - 1], comparison: [i, i - 1] };
      if (arr[i] < arr[i - 1]) {
        [arr[i], arr[i - 1]] = [arr[i - 1], arr[i]];
        lastSwap = i;
      }
    }
    start = lastSwap;
  }
}
