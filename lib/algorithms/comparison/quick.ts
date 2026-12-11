import type { SortGenerator, SortStep } from "../types";
import { insertionSortRange } from "./insertion";
import { shuffle } from "../helpers";

const INSERTION_THRESHOLD = 16;

/** Median-of-three; returns the median value (not index). */
function getPivot(
  arr: number[],
  left: number,
  mid: number,
  right: number,
): number {
  const a = arr[left],
    b = arr[mid],
    c = arr[right];
  // Classic median of three without swapping
  if (a < b) {
    if (b < c) return b;
    return a < c ? c : a;
  }
  if (a < c) return a;
  return b < c ? c : b;
}

function* partition(
  arr: number[],
  left: number,
  right: number,
): Generator<SortStep, number, unknown> {
  const mid = (left + right) >>> 1;
  const pivot = getPivot(arr, left, mid, right);
  let i = left - 1;
  let j = right + 1;

  while (true) {
    do {
      i++;
      yield { access: [i] };
    } while (arr[i] < pivot);

    do {
      j--;
      yield { access: [j] };
    } while (arr[j] > pivot);

    if (i >= j) return j;

    [arr[i], arr[j]] = [arr[j], arr[i]];
    yield { access: [i, j], swap: true };
  }
}

export function* quickSort(arr: number[]): SortGenerator {
  if (arr.length <= 1) return;

  yield* shuffle(arr);

  const stack: number[] = [0, arr.length - 1];
  while (stack.length > 0) {
    const high = stack.pop()!;
    const low = stack.pop()!;

    if (high <= low) continue;
    if (high - low <= INSERTION_THRESHOLD) {
      yield* insertionSortRange(arr, low, high);
      continue;
    }

    const pivotIndex = yield* partition(arr, low, high);
    // Push smaller partition first so it's popped last => bounded stack.
    const leftSize = pivotIndex - low;
    const rightSize = high - pivotIndex - 1;
    if (leftSize < rightSize) {
      if (pivotIndex + 1 < high) stack.push(pivotIndex + 1, high);
      if (low < pivotIndex) stack.push(low, pivotIndex);
    } else {
      if (low < pivotIndex) stack.push(low, pivotIndex);
      if (pivotIndex + 1 < high) stack.push(pivotIndex + 1, high);
    }
  }
}
