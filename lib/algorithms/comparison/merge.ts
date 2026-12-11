import type { SortGenerator } from "../types";
import { insertionSortRange } from "./insertion";

const INSERTION_THRESHOLD = 16;

function* merge(
  arr: number[],
  temp: number[],
  l: number,
  m: number,
  r: number,
): SortGenerator {
  let i = l;
  let j = m + 1;
  let k = l;

  while (i <= m && j <= r) {
    yield { access: [i, j], comparison: [i, j] };
    temp[k++] = arr[i] <= arr[j] ? arr[i++] : arr[j++];
  }
  while (i <= m) temp[k++] = arr[i++];
  while (j <= r) temp[k++] = arr[j++];

  for (let t = l; t <= r; t++) {
    arr[t] = temp[t];
    yield { access: [t], value: temp[t] };
  }
}

function* mergeSortRec(
  arr: number[],
  temp: number[],
  l: number,
  r: number,
): SortGenerator {
  if (r - l <= INSERTION_THRESHOLD) {
    yield* insertionSortRange(arr, l, r);
    return;
  }
  const m = l + ((r - l) >> 1);
  yield* mergeSortRec(arr, temp, l, m);
  yield* mergeSortRec(arr, temp, m + 1, r);
  yield* merge(arr, temp, l, m, r);
}

export function* mergeSort(arr: number[]): SortGenerator {
  if (arr.length <= 1) return;
  const temp = new Array<number>(arr.length);
  yield* mergeSortRec(arr, temp, 0, arr.length - 1);
}
