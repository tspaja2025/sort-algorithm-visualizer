import type { SortGenerator } from "../types";

export function* shellSort(arr: number[]): SortGenerator {
  const n = arr.length;
  for (let gap = n >> 1; gap > 0; gap >>= 1) {
    for (let i = gap; i < n; i++) {
      const temp = arr[i];
      let j = i;
      for (; j >= gap && arr[j - gap] > temp; j -= gap) {
        arr[j] = arr[j - gap];
        yield { access: [j, j - gap], swap: true };
      }
      if (j !== i) {
        arr[j] = temp;
        yield { access: [j] };
      }
    }
  }
}
