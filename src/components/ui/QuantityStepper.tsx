"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/format";

/** − / value / + control. `size="sm"` is the compact cart version. */
export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 20,
  label = "Quantity",
  size = "md",
}: {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  label?: string;
  size?: "sm" | "md";
}) {
  const sm = size === "sm";
  const btn = cn("grid h-full place-items-center hover:bg-wine/5", sm ? "w-10" : "w-12");
  const icon = sm ? "h-3.5 w-3.5" : "h-4 w-4";
  return (
    <div
      role="group"
      aria-label={label}
      className={cn("flex items-center rounded-full", sm ? "h-10 border border-wine/25" : "h-14 border-[1.5px] border-wine/30")}
    >
      <button onClick={() => onChange(Math.max(min, value - 1))} aria-label="Decrease quantity" className={cn(btn, "rounded-l-full")}>
        <Minus className={icon} />
      </button>
      <output aria-live="polite" className={cn("text-center font-semibold", sm ? "w-7 text-sm" : "w-8")}>
        {value}
      </output>
      <button onClick={() => onChange(Math.min(max, value + 1))} aria-label="Increase quantity" className={cn(btn, "rounded-r-full")}>
        <Plus className={icon} />
      </button>
    </div>
  );
}
