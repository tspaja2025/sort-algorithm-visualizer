"use client";

import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";

export interface RangeControlProps {
  label: string;
  value: number;
  onChange: (n: number) => void;
  min: number;
  max: number;
  step?: number;
  disabled?: boolean;
  displayValue?: string | number;
}

export function RangeControl({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  disabled = false,
  displayValue,
}: RangeControlProps) {
  return (
    <div className="grid gap-2">
      <Label className="flex justify-between">
        <span>{label}</span>
        <span>{displayValue ?? value}</span>
      </Label>
      <Slider
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        value={[value]}
        onValueChange={(v) => {
          const nextValue = Array.isArray(v) ? v[0] : v;
            onChange(nextValue);
        }}
      />
    </div>
  );
}
