import { SortGenerator } from "../types";

export function* pancakeSort(arr: number[]): SortGenerator {
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;
  const stats = () => ({ comparisons, swaps });

  function* findMax(end: number): Generator<never, number, unknown> {
    let mi = 0;
    for (let i = 1; i < end; i++) {
      comparisons++;
      yield { access: [i, mi], comparison: [i, mi], stats: stats() } as never;
      if (arr[i] > arr[mi]) mi = i;
    }
    return mi;
  }

  function* flip(end: number): Generator<never, void, unknown> {
    for (let start = 0; start < end; start++, end--) {
      swaps++;
      yield { access: [start, end], swap: true, stats: stats() } as never;
      [arr[start], arr[end]] = [arr[end], arr[start]];
    }
  }

  for (let curr = n; curr > 1; curr--) {
    const mi = yield* findMax(curr);
    if (mi === curr - 1) {
      yield { access: [], stats: stats() };
      continue;
    }
    yield* flip(mi);
    yield* flip(curr - 1);
  }
}
