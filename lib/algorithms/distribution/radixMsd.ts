import type { SortGenerator } from "../types";
import { insertionSortRange } from "../comparison/insertion";

const SMALL_BUCKET = 10;

function* countSortByDigit(
  arr: number[],
  exp: number,
  start: number,
  end: number,
): SortGenerator {
  const n = end - start + 1;
  const output = new Array<number>(n);
  const count = new Array<number>(10).fill(0);

  for (let i = start; i <= end; i++) {
    count[Math.floor(arr[i] / exp) % 10]++;
    yield { access: [i] };
  }
  for (let i = 1; i < 10; i++) count[i] += count[i - 1];
  for (let i = end; i >= start; i--) {
    output[--count[Math.floor(arr[i] / exp) % 10]] = arr[i];
    yield { access: [i] };
  }
  for (let i = 0; i < n; i++) {
    arr[start + i] = output[i];
    yield { access: [start + i] };
  }
}

function* msdRec(
  arr: number[],
  exp: number,
  start: number,
  end: number,
): SortGenerator {
  if (start >= end || exp < 1) return;
  const n = end - start + 1;
  if (n <= SMALL_BUCKET) {
    yield* insertionSortRange(arr, start, end);
    return;
  }

  yield* countSortByDigit(arr, exp, start, end);

  const bucketStarts = new Array<number>(11).fill(0);
  for (let i = start; i <= end; i++) {
    bucketStarts[(Math.floor(arr[i] / exp) % 10) + 1]++;
    yield { access: [i] };
  }
  for (let i = 1; i < 11; i++) bucketStarts[i] += bucketStarts[i - 1];

  for (let d = 0; d < 10; d++) {
    const bs = start + bucketStarts[d];
    const be = start + bucketStarts[d + 1] - 1;
    if (be > bs) yield* msdRec(arr, Math.floor(exp / 10), bs, be);
  }
}

export function* radixMSD(arr: number[]): SortGenerator {
  if (arr.length <= 1) return;
  if (arr.some((v) => v < 0 || !Number.isInteger(v))) return;
  const max = Math.max(...arr);
  let exp = 1;
  while (Math.floor(max / exp) > 0) exp *= 10;
  exp /= 10;
  yield* msdRec(arr, exp, 0, arr.length - 1);
}
