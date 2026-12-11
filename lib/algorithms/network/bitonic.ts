import type { SortGenerator } from "../types";

function* compAndSwap(
  arr: number[],
  i: number,
  j: number,
  dir: 0 | 1,
): SortGenerator {
  yield { access: [i, j], comparison: [i, j] };
  if (arr[i] > arr[j] === (dir === 1)) {
    [arr[i], arr[j]] = [arr[j], arr[i]];
    yield { access: [i, j], swap: true };
  }
}

function* merge(
  arr: number[],
  low: number,
  cnt: number,
  dir: 0 | 1,
): SortGenerator {
  if (cnt <= 1) return;
  const k = cnt >> 1;
  for (let i = low; i < low + k; i++) yield* compAndSwap(arr, i, i + k, dir);
  yield* merge(arr, low, k, dir);
  yield* merge(arr, low + k, k, dir);
}

function* sort(
  arr: number[],
  low: number,
  cnt: number,
  dir: 0 | 1,
): SortGenerator {
  if (cnt <= 1) return;
  const k = cnt >> 1;
  yield* sort(arr, low, k, 1);
  yield* sort(arr, low + k, k, 0);
  yield* merge(arr, low, cnt, dir);
}

export function* bitonicSort(arr: number[]): SortGenerator {
  if (arr.length <= 1) return;
  yield* sort(arr, 0, arr.length, 1);
}
