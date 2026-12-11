import { SortGenerator } from "../types";

export function* gnomeSort(arr: number[]): SortGenerator {
  const n = arr.length;
  let pos = 0;
  let lastUnsorted = n;
  while (pos < lastUnsorted) {
    if (pos === 0 || arr[pos] >= arr[pos - 1]) {
      yield { access: [pos], comparison: pos > 0 ? [pos, pos - 1] : [] };
      pos++;
    } else {
      yield { access: [pos, pos - 1], comparison: [pos, pos - 1] };
      [arr[pos], arr[pos - 1]] = [arr[pos - 1], arr[pos]];
      if (pos === lastUnsorted - 1) lastUnsorted--;
      pos--;
    }
  }
}
