import { create } from "zustand";
import { generateArray, shuffle } from "./sort-utils";

interface StoreState {
  /** Mutated in place by the sort generator. Renderer reads this. */
  arrayToSort: number[];
  running: boolean;
  sortTime: number;
  setSortTime: (t: number) => void;
  resetSortTime: () => void;
  setArrayToSort: (a: number[]) => void;
  setRunning: (r: boolean) => void;
  regenerateArray: (size: number, order?: "sorted" | "shuffled") => void;
}

export const useStore = create<StoreState>((set) => ({
  arrayToSort: shuffle(generateArray(300)),
  running: false,
  sortTime: 0,
  setSortTime: (sortTime) => set({ sortTime }),
  resetSortTime: () => set({ sortTime: 0 }),
  setArrayToSort: (arrayToSort) => set({ arrayToSort }),
  setRunning: (running) => set({ running }),
  regenerateArray: (size, order = "shuffled") =>
    set({
      arrayToSort:
        order === "sorted" ? generateArray(size) : shuffle(generateArray(size)),
    }),
}));
