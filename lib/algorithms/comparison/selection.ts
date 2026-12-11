import type { SortGenerator } from "../types";

export function* selectionSort(arr: number[]): SortGenerator {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let min = i;
    for (let j = i + 1; j < n; j++) {
      yield { access: [i, j], comparison: [j, min] };
      if (arr[j] < arr[min]) min = j;
    }
    if (min !== i) {
      [arr[i], arr[min]] = [arr[min], arr[i]];
      yield { access: [i, min], swap: true };
    }
  }
}
