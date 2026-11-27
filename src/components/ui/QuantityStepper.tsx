"use client";

import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/cn";

export function QuantityStepper({
  value,
  onChange,
  max,
  min = 1,
  label = "produk",
  className,
}: {
  value: number;
  onChange: (value: number) => void;
  max: number;
  min?: number;
  label?: string;
  className?: string;
}) {
  return (
    <div className={cn("inline-flex items-stretch border border-line bg-paper", className)}>
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label={`Kurangi jumlah ${label}`}
        className="flex w-9 items-center justify-center transition-colors hover:bg-bone disabled:cursor-not-allowed disabled:opacity-30"
      >
        <Minus size={13} aria-hidden="true" />
      </button>
      <span
        aria-live="polite"
        className="flex w-9 items-center justify-center border-x border-line font-mono text-xs tabular-nums"
      >
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label={`Tambah jumlah ${label}`}
        className="flex w-9 items-center justify-center transition-colors hover:bg-bone disabled:cursor-not-allowed disabled:opacity-30"
      >
        <Plus size={13} aria-hidden="true" />
      </button>
    </div>
  );
}
