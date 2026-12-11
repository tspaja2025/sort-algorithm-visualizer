"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Algorithm, SortGenerator } from "@/lib/algorithms/types";
import { stepsPerFrame } from "./sort-utils";

export interface SortEngine {
  running: boolean;
  isReady: boolean;
  accessRef: React.MutableRefObject<ReadonlySet<number>>;
  setRunning: (r: boolean) => void;
  setDelay: (d: number) => void;
  install: (algorithm: Algorithm | null, array: number[]) => void;
  step: () => void;
  stop: () => void;
}

interface Options {
  onAccessChange?: (access: ReadonlySet<number>) => void;
  onDone?: () => void;
}

export function useSortEngine({
  onAccessChange,
  onDone,
}: Options = {}): SortEngine {
  const genRef = useRef<SortGenerator | null>(null);
  const runningRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const delayRef = useRef(2);
  const accessRef = useRef<ReadonlySet<number>>(new Set());
  const [running, setRunningState] = useState(false);
  const [isReady, setIsReady] = useState(false);

  const setRunning = useCallback((r: boolean) => {
    runningRef.current = r;
    setRunningState(r);
  }, []);

  const emit = useCallback(
    (access: ReadonlySet<number>) => {
      accessRef.current = access;
      onAccessChange?.(access);
    },
    [onAccessChange],
  );

  const tick = useCallback(() => {
    const gen = genRef.current;
    if (!gen || !runningRef.current) return;

    const budget = stepsPerFrame(delayRef.current);
    let last: number[] = [];

    for (let i = 0; i < budget; i++) {
      const next = gen.next();
      if (next.done) {
        emit(new Set());
        setRunning(false);
        onDone?.();
        return;
      }
      if (next.value) last = next.value.access ?? next.value.comparison ?? last;
    }

    emit(new Set(last));
    // eslint-disable-next-line
    rafRef.current = requestAnimationFrame(tick);
  }, [emit, onDone, setRunning]);

  useEffect(() => {
    if (!running) {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      return;
    }
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, [running, tick]);

  const install = useCallback(
    (algorithm: Algorithm | null, array: number[]) => {
      setRunning(false);
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      genRef.current = algorithm ? algorithm.function(array) : null;
      emit(new Set());
      setIsReady(algorithm != null);
    },
    [emit, setRunning],
  );

  const step = useCallback(() => {
    const gen = genRef.current;
    if (!gen) return;
    setRunning(false);
    const next = gen.next();
    if (next.done) {
      emit(new Set());
      onDone?.();
      return;
    }
    emit(new Set(next.value?.access ?? next.value?.comparison ?? []));
  }, [emit, onDone, setRunning]);

  const stop = useCallback(() => setRunning(false), [setRunning]);
  const setDelay = useCallback((d: number) => {
    delayRef.current = d;
  }, []);

  return {
    running,
    isReady,
    accessRef,
    setRunning,
    setDelay,
    install,
    step,
    stop,
  };
}
