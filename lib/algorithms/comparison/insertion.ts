import { SortGenerator } from "../types";

/** Insertion sort over [left, right] inclusive. Exported for reuse. */
export function* insertionSortRange(
  arr: number[],
  left: number,
  right: number,
): SortGenerator {
  for (let i = left + 1; i <= right; i++) {
    const key = arr[i];
    let j = i - 1;
    while (j >= left) {
      yield { access: [j, i], comparison: [j, i] };
      if (arr[j] <= key) break;
      arr[j + 1] = arr[j];
      yield { access: [j + 1], swap: true };
      j--;
    }
    if (j + 1 !== i) {
      arr[j + 1] = key;
      yield { access: [j + 1] };
    }
  }
}

export function* insertionSort(arr: number[]): SortGenerator {
  yield* insertionSortRange(arr, 0, arr.length - 1);
}
