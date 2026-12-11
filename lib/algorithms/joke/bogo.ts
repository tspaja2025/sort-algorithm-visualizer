import type { SortGenerator } from "../types";
import { isSortedAsc, shuffle } from "../helpers";

const MAX_ATTEMPTS = 20_000;

export function* bogoSort(arr: number[]): SortGenerator {
  if (arr.length <= 1) return;

  let attempts = 0;
  let sorted = yield* isSortedAsc(arr);
  yield { stats: { attempts, sorted } };

  while (!sorted && attempts < MAX_ATTEMPTS) {
    attempts++;
    yield* shuffle(arr);
    sorted = yield* isSortedAsc(arr);
    yield { stats: { attempts, sorted } };
  }

  if (attempts >= MAX_ATTEMPTS) {
    yield { warning: `Maximum attempts (${MAX_ATTEMPTS}) reached` };
  } else {
    yield { message: `Sorted in ${attempts} attempts!` };
  }
}
