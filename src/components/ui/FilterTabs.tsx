"use client";

import { LayoutGroup, motion } from "motion/react";
import { cn } from "@/lib/format";

/** Pill-style filter bar with a sliding active background. */
export function FilterTabs<T extends string>({
  options,
  value,
  onChange,
  label,
  id,
}: {
  options: readonly { id: T; label: string }[];
  value: T;
  onChange: (id: T) => void;
  label: string;
  /** Unique per page so the sliding pill animates only within this bar. */
  id: string;
}) {
  return (
    <div role="tablist" aria-label={label} className="flex flex-wrap gap-2">
      <LayoutGroup id={id}>
        {options.map((o) => (
          <button
            key={o.id}
            role="tab"
            aria-selected={value === o.id}
            onClick={() => onChange(o.id)}
            className={cn(
              "relative rounded-full px-5 py-2.5 text-sm font-semibold transition",
              value === o.id ? "text-blush" : "text-wine hover:bg-wine/5",
            )}
          >
            {value === o.id && (
              <motion.span
                layoutId="filter-pill"
                className="absolute inset-0 rounded-full bg-wine"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative">{o.label}</span>
          </button>
        ))}
      </LayoutGroup>
    </div>
  );
}
