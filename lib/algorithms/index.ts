import type { AlgorithmCategory } from "./types";
import { RangeArraySizePowerOfTwo } from "@/components/RangeArraySizePowerOfTwo";

import { bubbleSort } from "./comparison/bubble";
import { quickSort } from "./comparison/quick";
import { shellSort } from "./comparison/shell";
import { mergeSort } from "./comparison/merge";
import { insertionSort } from "./comparison/insertion";
import { selectionSort } from "./comparison/selection";
import { heapSort } from "./comparison/heap";
import { timSort } from "./comparison/tim";
import { gnomeSort } from "./comparison/gnome";
import { cycleSort } from "./comparison/cycle";
import { cocktailSort } from "./comparison/cocktail";
import { pancakeSort } from "./comparison/pancake";
import { exchangeSort } from "./comparison/exchange";
import { oddEvenSort } from "./comparison/oddEven";
import { stoogeSort } from "./comparison/stooge";
import { radixLSD } from "./distribution/radixLsd";
import { radixMSD } from "./distribution/radixMsd";
import { bitonicSort } from "./network/bitonic";
import { bogoSort } from "./joke/bogo";

export const algorithms: AlgorithmCategory[] = [
  [
    { name: "Bubble Sort", function: bubbleSort },
    { name: "Quick Sort", function: quickSort },
    { name: "Shell Sort", function: shellSort },
    { name: "Merge Sort", function: mergeSort },
    { name: "Insertion Sort", function: insertionSort },
    { name: "Selection Sort", function: selectionSort },
    { name: "Radix LSD Sort", function: radixLSD },
    { name: "Radix MSD Sort", function: radixMSD },
    { name: "Heap Sort", function: heapSort },
    {
      name: "Bitonic Sort",
      function: bitonicSort,
      arraySizeComponent: RangeArraySizePowerOfTwo,
    },
    { name: "Tim Sort", function: timSort },
    { name: "Gnome Sort", function: gnomeSort },
    { name: "Cycle Sort", function: cycleSort },
    { name: "Cocktail Sort", function: cocktailSort },
    { name: "Pancake Sort", function: pancakeSort },
  ],
  [
    { name: "Stooge Sort", function: stoogeSort },
    { name: "Bogo Sort", function: bogoSort },
    { name: "Exchange Sort", function: exchangeSort },
    { name: "Odd Even Sort", function: oddEvenSort },
  ],
];

export type {
  Algorithm,
  AlgorithmCategory,
  SortStep,
  SortGenerator,
} from "./types";
