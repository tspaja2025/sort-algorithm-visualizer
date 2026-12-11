import { SortStep } from "./types";

export function* swap(
  arr: number[],
  i: number,
  j: number,
): Generator<SortStep, void, unknown> {
  if (i === j) return;
  [arr[i], arr[j]] = [arr[j], arr[i]];
  yield { access: [i, j], swap: true };
}

export function* isSortedAsc(
  arr: number[],
): Generator<SortStep, boolean, unknown> {
  for (let i = 1; i < arr.length; i++) {
    yield { access: [i - 1, i], comparison: [i - 1, i] };
    if (arr[i] < arr[i - 1]) return false;
  }
  return true;
}

/** Fisher–Yates shuffle, yielding each swap. */
export function* shuffle(arr: number[]): Generator<SortStep, void, unknown> {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    yield* swap(arr, i, j);
  }
}

export function isPowerOfTwo(n: number): boolean {
  return n > 0 && (n & (n - 1)) === 0;
}
