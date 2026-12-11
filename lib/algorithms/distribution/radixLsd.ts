import type { SortGenerator } from "../types";

function* countSort(arr: number[], exp: number): SortGenerator {
  const n = arr.length;
  const count = new Array<number>(10).fill(0);
  const output = new Array<number>(n);

  for (let i = 0; i < n; i++) {
    count[Math.floor(arr[i] / exp) % 10]++;
    yield { access: [i] };
  }
  for (let i = 1; i < 10; i++) count[i] += count[i - 1];
  for (let i = n - 1; i >= 0; i--) {
    output[--count[Math.floor(arr[i] / exp) % 10]] = arr[i];
    yield { access: [i] };
  }
  for (let i = 0; i < n; i++) {
    arr[i] = output[i];
    yield { access: [i] }; // copy-back, not a swap
  }
}

export function* radixLSD(arr: number[]): SortGenerator {
  if (arr.length <= 1) return;
  if (arr.some((v) => v < 0 || !Number.isInteger(v))) return;

  const max = Math.max(...arr);
  for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
    yield* countSort(arr, exp);
  }
}
