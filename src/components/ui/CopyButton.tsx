"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/format";

/** Copies text, for visitors whose browser has no mail app set up. */
export function CopyButton({ text, label, className }: { text: string; label: string; className?: string }) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  return (
    <button
      type="button"
      onClick={() =>
        navigator.clipboard.writeText(text).then(
          () => setState("done"),
          () => setState("failed"),
        )
      }
      className={cn("inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline", className)}
    >
      {state === "done" ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      <span aria-live="polite">{state === "done" ? "Copied" : state === "failed" ? "Couldn't copy" : label}</span>
    </button>
  );
}
