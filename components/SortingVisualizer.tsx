"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useShallow } from "zustand/react/shallow";

import { algorithms } from "@/lib/algorithms";
import type { Algorithm } from "@/lib/algorithms/types";

import { DarkModeToggle } from "@/components/DarkModeToggle";
import { AlgorithmSelector } from "@/components/AlgorithmSelector";
import { BarsRender } from "@/components/BarsRender";
import { ControlButtons } from "@/components/ControlButtons";
import { RangeControl } from "@/components/RangeControl";
import { SortTimer } from "@/components/SortTimer";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useStore } from "@/lib/algorithms/store";
import { useSortEngine } from "@/lib/algorithms/use-sort-engine";
import { useSortTimer } from "@/hooks/use-sort-timer";
import {
  computeRealDelay,
  CONFIG,
  generateArray,
  slugify,
} from "@/lib/algorithms/sort-utils";

export function SortingVisualizer() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // ---- store (minimal, shallow) ----
  const {
    arrayToSort,
    setArrayToSort,
    setRunning,
    sortTime,
    setSortTime,
    resetSortTime,
  } = useStore(
    useShallow((s) => ({
      arrayToSort: s.arrayToSort,
      setArrayToSort: s.setArrayToSort,
      setRunning: s.setRunning,
      sortTime: s.sortTime,
      setSortTime: s.setSortTime,
      resetSortTime: s.resetSortTime,
    })),
  );

  const [algorithm, setAlgorithm] = useState<Algorithm | null>(null);
  const [size, setSize] = useState(300);
  const [delay, setDelayRaw] = useState(2);
  const sizeRef = useRef(size);

  useEffect(() => {
    sizeRef.current = size;
  }, [size]);

  // ---- engine ----
  const engine = useSortEngine({
    onDone: () => setRunning(false),
  });

  // Delay changes go through a ref-only path — no loop restart.
  const setDelay = useCallback(
    (d: number) => {
      setDelayRaw(d);
      engine.setDelay(d);
    },
    [engine],
  );

  // ---- timer ----
  useSortTimer(engine.running, setSortTime, resetSortTime);

  // ---- algorithm selection ----
  const algorithmMap = useMemo(
    () => new Map(algorithms.flat().map((a) => [slugify(a.name), a])),
    [],
  );

  const selectAlgorithm = useCallback(
    (algo: Algorithm, updateUrl = true) => {
      setAlgorithm(algo);
      engine.install(algo, arrayToSort);
      if (updateUrl) {
        const params = new URLSearchParams(searchParams);
        params.set("algorithm", slugify(algo.name));
        router.replace(`?${params.toString()}`, { scroll: false });
      }
    },
    [arrayToSort, engine, router, searchParams],
  );

  // ---- initial algorithm from URL ----
  useEffect(() => {
    if (algorithm) return;
    const selected = searchParams.get("algorithm");
    const algo = selected ? algorithmMap.get(selected) : algorithms[0][0];
    // eslint-disable-next-line
    if (algo) selectAlgorithm(algo, false);
  }, [algorithm, searchParams, algorithmMap, selectAlgorithm]);

  // ---- size change: rebuild a fresh sorted array and reinstall ----
  useEffect(() => {
    if (!algorithm) return;
    if (arrayToSort.length === size) return;
    const next = generateArray(size);
    setArrayToSort(next);
    engine.install(algorithm, next);
    setRunning(false);
  }, [size, algorithm, arrayToSort.length, engine, setArrayToSort, setRunning]);

  // ---- commands ----
  const reset = useCallback(() => {
    if (!algorithm) return;
    setRunning(false);
    const next = generateArray(size);
    setArrayToSort(next);
    engine.install(algorithm, next);
  }, [algorithm, engine, setRunning, setArrayToSort, size]);

  const step = useCallback(() => engine.step(), [engine]);

  const toggleRun = useCallback(() => {
    if (!engine.isReady) return;
    engine.setRunning(!engine.running);
    setRunning(!engine.running);
  }, [engine, setRunning]);

  // Keep store `running` in sync if engine stops internally (e.g. done).
  useEffect(() => {
    setRunning(engine.running);
  }, [engine.running, setRunning]);

  // ---- array-shape helpers ----
  const onShuffle = useCallback(() => {
    if (!algorithm) return;
    const next = generateArray(size);
    // shuffle with Math.random
    for (let i = next.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [next[i], next[j]] = [next[j], next[i]];
    }
    setArrayToSort(next);
    engine.install(algorithm, next);
    setRunning(false);
  }, [algorithm, engine, setArrayToSort, setRunning, size]);

  const onReverse = useCallback(() => {
    if (!algorithm) return;
    const next = [...arrayToSort].reverse();
    setArrayToSort(next);
    engine.install(algorithm, next);
    setRunning(false);
  }, [algorithm, arrayToSort, engine, setArrayToSort, setRunning]);

  const onValley = useCallback(() => {
    if (!algorithm) return;
    const sorted = [...arrayToSort].sort((a, b) => a - b);
    const odds = sorted.filter((v) => v % 2 === 1).reverse();
    const evens = sorted.filter((v) => v % 2 === 0);
    const next = [...odds, ...evens];
    setArrayToSort(next);
    engine.install(algorithm, next);
    setRunning(false);
  }, [algorithm, arrayToSort, engine, setArrayToSort, setRunning]);

  const onMountain = useCallback(() => {
    if (!algorithm) return;
    const sorted = [...arrayToSort].sort((a, b) => a - b);
    const odds = sorted.filter((v) => v % 2 === 1);
    const evens = sorted.filter((v) => v % 2 === 0).reverse();
    const next = [...odds, ...evens];
    setArrayToSort(next);
    engine.install(algorithm, next);
    setRunning(false);
  }, [algorithm, arrayToSort, engine, setArrayToSort, setRunning]);

  // ---- render controls for array size ----
  const arraySizeComponent = algorithm?.arraySizeComponent ? (
    <algorithm.arraySizeComponent
      size={size}
      setSizeAction={setSize}
      disabled={engine.running}
    />
  ) : (
    <RangeControl
      label="Array size"
      value={size}
      onChange={setSize}
      min={CONFIG.limits.minSize}
      max={CONFIG.limits.maxSize}
      disabled={engine.running}
      displayValue={`${size} bars`}
    />
  );

  return (
    <div className="font-sans grid h-screen gap-2">
      <Card className="rounded-none border-0 shadow-none">
        <CardHeader>
          <CardTitle>Algorithm Visualizer</CardTitle>
          <CardDescription>
            <SortTimer time={sortTime} />
          </CardDescription>
          <CardAction className="flex items-center gap-2">
            <DarkModeToggle />
            <AlgorithmSelector
              selectAlgorithmAction={selectAlgorithm}
              selectedAlgorithm={algorithm}
            />
          </CardAction>
        </CardHeader>

        <CardContent className="flex min-h-80 grow">
          <BarsRender array={arrayToSort} accessRef={engine.accessRef} />
        </CardContent>

        <CardFooter className="gap-2">
          <div className="flex-1">
            <ControlButtons
              running={engine.running}
              onStartStop={toggleRun}
              onStep={step}
              onReset={reset}
              onShuffle={onShuffle}
              onReverse={onReverse}
              onValley={onValley}
              onMountain={onMountain}
            />
          </div>
          <div className="flex flex-1 flex-col gap-2">
            {arraySizeComponent}
            <RangeControl
              label="Delay"
              value={delay}
              onChange={setDelay}
              min={CONFIG.limits.minDelay}
              max={CONFIG.limits.maxDelay}
              step={1}
              displayValue={`${computeRealDelay(delay)} ms`}
            />
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
