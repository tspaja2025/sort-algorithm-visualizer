import { SortGenerator } from "../types";

function* stoogeRec(arr: number[], l: number, h: number): SortGenerator {
  if (l >= h) return;
  if (arr[l] > arr[h]) {
    [arr[l], arr[h]] = [arr[h], arr[l]];
    yield { access: [l, h], swap: true };
  }
  if (h - l + 1 > 2) {
    const t = Math.floor((h - l + 1) / 3);
    yield* stoogeRec(arr, l, h - t);
    yield* stoogeRec(arr, l + t, h);
    yield* stoogeRec(arr, l, h - t);
  }
}

export function* stoogeSort(arr: number[]): SortGenerator {
  yield* stoogeRec(arr, 0, arr.length - 1);
}
