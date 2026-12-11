import { SortGenerator } from "../types";

export function* exchangeSort(arr: number[]): SortGenerator {
  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      yield { access: [i, j], comparison: [i, j] };
      if (arr[i] > arr[j]) {
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
    }
  }
}
