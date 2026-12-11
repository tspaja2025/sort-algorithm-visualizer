import type { SortGenerator } from "../types";

export function* cycleSort(arr: number[]): SortGenerator {
  const n = arr.length;
  if (n <= 1) return;

  for (let start = 0; start < n - 1; start++) {
    let item = arr[start];
    let pos = start;
    for (let i = start + 1; i < n; i++) {
      yield { access: [i], comparison: [i] };
      if (arr[i] < item) pos++;
    }
    if (pos === start) continue;

    while (pos < n && item === arr[pos]) pos++;
    if (pos >= n) continue; // ← fixes out-of-bounds when all duplicates

    [arr[pos], item] = [item, arr[pos]];
    yield { access: [pos], swap: true };

    while (pos !== start) {
      pos = start;
      for (let i = start + 1; i < n; i++) {
        yield { access: [i], comparison: [i] };
        if (arr[i] < item) pos++;
      }
      while (pos < n && item === arr[pos]) pos++;
      if (item !== arr[pos]) {
        [arr[pos], item] = [item, arr[pos]];
        yield { access: [pos], swap: true };
      }
    }
  }
}
