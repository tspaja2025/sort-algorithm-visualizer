"use client";

import { Button } from "@/components/ui/button";
import { BtnProps, ControlButtonsProps } from "@/lib/algorithms/types";

export function ControlButtons(props: ControlButtonsProps) {
  const buttons: BtnProps[] = [
    {
      key: "start",
      label: props.running ? "Stop" : "Start",
      variant: props.running ? "secondary" : "default",
      onClick: props.onStartStop,
    },
    { key: "step", label: "Step", onClick: props.onStep },
    { key: "shuffle", label: "Shuffle", onClick: props.onShuffle },
    { key: "reverse", label: "Reverse", onClick: props.onReverse },
    { key: "valley", label: "Valley", onClick: props.onValley },
    { key: "mountain", label: "Mountain", onClick: props.onMountain },
  ];

  return (
    <div className="grid grid-cols-3 gap-2">
      {buttons.map(({ key, label, variant, onClick }) => (
        <Button key={key} variant={variant} onClick={onClick}>
          {label}
        </Button>
      ))}
    </div>
  );
}
