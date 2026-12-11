import type { SortGenerator } from "../types";

const MIN_MERGE = 32;

function minRunLength(n: number): number {
  let r = 0;
  while (n >= MIN_MERGE) {
    r |= n & 1;
    n >>= 1;
  }
  return n + r;
}

function* binaryInsertionSort(
  arr: number[],
  start: number,
  end: number,
): SortGenerator {
  for (let i = start + 1; i <= end; i++) {
    const key = arr[i];
    let left = start;
    let right = i - 1;
    while (left <= right) {
      const mid = (left + right) >>> 1;
      yield { access: [i, mid], comparison: [i, mid] };
      if (arr[mid] <= key) left = mid + 1;
      else right = mid - 1;
    }
    for (let j = i; j > left; j--) {
      arr[j] = arr[j - 1];
      yield { access: [j, j - 1], swap: true };
    }
    if (left !== i) {
      arr[left] = key;
      yield { access: [left] };
    }
  }
}

function* countRunAndMakeAscending(
  arr: number[],
  start: number,
  end: number,
): Generator<never, number, unknown> {
  if (start >= end) return start;
  let runEnd = start;
  if (arr[start] > arr[start + 1]) {
    while (runEnd < end && arr[runEnd] > arr[runEnd + 1]) {
      yield { access: [runEnd + 1], comparison: [runEnd, runEnd + 1] } as never;
      runEnd++;
    }
    for (let l = start, r = runEnd; l < r; l++, r--) {
      [arr[l], arr[r]] = [arr[r], arr[l]];
      yield { access: [l, r], swap: true } as never;
    }
  } else {
    while (runEnd < end && arr[runEnd] <= arr[runEnd + 1]) {
      yield {
        access: [runEnd, runEnd + 1],
        comparison: [runEnd, runEnd + 1],
      } as never;
      runEnd++;
    }
  }
  return runEnd;
}

function* merge(
  arr: number[],
  lo: number,
  mid: number,
  hi: number,
): SortGenerator {
  const left = arr.slice(lo, mid + 1);
  const right = arr.slice(mid + 1, hi + 1);
  let i = 0,
    j = 0,
    k = lo;
  while (i < left.length && j < right.length) {
    yield { access: [k], comparison: [lo + i, mid + 1 + j] };
    arr[k++] = left[i] <= right[j] ? left[i++] : right[j++];
  }
  while (i < left.length) {
    arr[k++] = left[i++];
    yield { access: [k - 1] };
  }
  while (j < right.length) {
    arr[k++] = right[j++];
    yield { access: [k - 1] };
  }
}

export function* timSort(arr: number[]): SortGenerator {
  const n = arr.length;
  if (n < 2) return;

  const minRun = minRunLength(n);
  const runStack: Array<[base: number, len: number]> = [];
  let current = 0;

  const mergeAt = function* (i: number): SortGenerator {
    const [b1, l1] = runStack[i];
    const [, l2] = runStack[i + 1];
    yield* merge(arr, b1, b1 + l1 - 1, b1 + l1 + l2 - 1);
    runStack.splice(i, 2, [b1, l1 + l2]);
  };

  while (current < n) {
    const runEnd = yield* countRunAndMakeAscending(arr, current, n - 1);
    let runLen = runEnd - current + 1;
    if (runLen < minRun) {
      const target = Math.min(minRun, n - current);
      yield* binaryInsertionSort(arr, current, current + target - 1);
      runLen = target;
    }
    runStack.push([current, runLen]);

    // TimSort invariant maintenance (correct per reference impl)
    while (runStack.length > 1) {
      const s = runStack.length;
      if (
        s >= 3 &&
        runStack[s - 3][1] <= runStack[s - 2][1] + runStack[s - 1][1]
      ) {
        yield* mergeAt(runStack[s - 3][1] < runStack[s - 1][1] ? s - 3 : s - 2);
      } else if (runStack[s - 2][1] <= runStack[s - 1][1]) {
        yield* mergeAt(s - 2);
      } else break;
    }

    current += runLen;
  }

  while (runStack.length > 1) yield* mergeAt(runStack.length - 2);
}
