import type { SortGenerator } from "../types";

export function* oddEvenSort(arr: number[]): SortGenerator {
  const n = arr.length;
  let sorted = false;

  while (!sorted) {
    sorted = true;
    for (let i = 1; i < n - 1; i += 2) {
      yield { access: [i, i + 1], comparison: [i, i + 1] };
      if (arr[i] > arr[i + 1]) {
        [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
        sorted = false;
      }
    }
    for (let i = 0; i < n - 1; i += 2) {
      yield { access: [i, i + 1], comparison: [i, i + 1] };
      if (arr[i] > arr[i + 1]) {
        [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
        sorted = false;
      }
    }
  }
}
