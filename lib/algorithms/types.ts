import { ComponentType } from "react";

export interface BarsRenderProps {
  /** The live array — mutated in place by the sort. */
  array: number[];
  /** Set of currently accessed indices. Read on every frame. */
  accessRef: React.MutableRefObject<ReadonlySet<number>>;
  spaceWidth?: number;
  transitionSpeed?: number;
}

export interface ColorScheme {
  accessed: string;
  sorted: string;
  default: string;
  grid: string;
}

export type SortTimerProps = { time: number };

export type ControlButtonsProps = {
  running: boolean;
  onStartStop: () => void;
  onStep: () => void;
  onReset: () => void;
  onShuffle: () => void;
  onReverse: () => void;
  onValley: () => void;
  onMountain: () => void;
};

export interface BtnProps {
  key: string;
  label: string;
  variant?:
    | "link"
    | "secondary"
    | "default"
    | "outline"
    | "ghost"
    | "destructive"
    | null
    | undefined;
  onClick: () => void;
}

// A single step in the sort animation.
export interface SortStep {
  /** Indices currently being read/compared/written. */
  access?: number[];
  /** Indices being compared (highlighted differently than access). */
  comparison?: number[];
  /** Indices involved in a swap. */
  swap?: boolean;
  /** Arbitrary scalar stats (pass count, gap, etc.) shown in the UI. */
  stats?: Record<string, number | boolean | string>;
  /** Optional warning/message to surface to the user. */
  warning?: string;
  message?: string;
  value?: number;
}

/** Every sort is a generator producing SortStep, mutating `arr` in place. */
export type SortGenerator = Generator<SortStep, void, unknown>;

/** A named algorithm with optional per-algorithm UI hooks. */
export interface Algorithm {
  name: string;
  function: (arr: number[]) => SortGenerator;
  /** Optional per-algorithm UI override. Receives size + setter. */
  arraySizeComponent?: ComponentType<ArraySizeControlProps>;
  // eslint-disable-next-line
  instance?: any;
}

export interface ArraySizeControlProps {
  size: number;
  setSizeAction: (n: number) => void;
  disabled?: boolean;
}

export type AlgorithmCategory = Algorithm[];

export interface RenderState {
  array: number[];
  /** Indices currently accessed / compared, for highlight */
  access: ReadonlySet<number>;
}
