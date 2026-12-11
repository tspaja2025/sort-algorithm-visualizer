"use client";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import type { ArraySizeControlProps } from "@/lib/algorithms/types";

const STEPS = [2, 4, 8, 16, 32, 64, 128, 256, 512, 1024];

export function RangeArraySizePowerOfTwo({
  size,
  setSizeAction,
  disabled = false,
}: ArraySizeControlProps) {
  const currentSize = STEPS.reduce((prev, curr) =>
    Math.abs(curr - size) < Math.abs(prev - size) ? curr : prev,
  );

  return (
    <div className="mb-2 w-full space-y-2">
      <Label className="flex items-center justify-between">
        <span>Array size</span>
        <span className="text-sm text-muted-foreground">
          {currentSize} bars
        </span>
      </Label>
      <div className="flex flex-wrap gap-1">
        {STEPS.map((value) => (
          <Button
            key={value}
            variant={currentSize === value ? "default" : "outline"}
            size="sm"
            className="h-6 px-2 text-xs"
            disabled={disabled}
            onClick={() => setSizeAction(value)}
            aria-label={String(value)}
          >
            {value}
          </Button>
        ))}
      </div>
    </div>
  );
}
