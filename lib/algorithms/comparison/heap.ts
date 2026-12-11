import type { SortGenerator } from "../types";

function* siftDown(arr: number[], n: number, i: number): SortGenerator {
  while (true) {
    const l = 2 * i + 1;
    const r = l + 1;
    let largest = i;

    if (l < n) {
      yield { access: [l, largest], comparison: [l, largest] };
      if (arr[l] > arr[largest]) largest = l;
    }
    if (r < n) {
      yield { access: [r, largest], comparison: [r, largest] };
      if (arr[r] > arr[largest]) largest = r;
    }
    if (largest === i) return;

    [arr[i], arr[largest]] = [arr[largest], arr[i]];
    yield { access: [i, largest], swap: true };
    i = largest;
  }
}

export function* heapSort(arr: number[]): SortGenerator {
  const n = arr.length;
  for (let i = (n >> 1) - 1; i >= 0; i--) yield* siftDown(arr, n, i);
  for (let i = n - 1; i > 0; i--) {
    [arr[0], arr[i]] = [arr[i], arr[0]];
    yield { access: [0, i], swap: true };
    yield* siftDown(arr, i, 0);
  }
}
