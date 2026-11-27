"use client";

import { X } from "lucide-react";

export type FilterChip = {
  key: string;
  label: string;
  onRemove: () => void;
};

export function ActiveFilters({
  chips,
  onReset,
}: {
  chips: FilterChip[];
  onReset: () => void;
}) {
  if (chips.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {chips.map((chip) => (
        <button
          key={chip.key}
          type="button"
          onClick={chip.onRemove}
          className="inline-flex items-center gap-1.5 border border-line bg-paper px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] transition-colors hover:border-ink"
        >
          {chip.label}
          <X size={11} aria-hidden="true" />
          <span className="sr-only">Hapus filter</span>
        </button>
      ))}
      <button
        type="button"
        onClick={onReset}
        className="px-2 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-concrete underline underline-offset-4 hover:text-ink"
      >
        Reset semua
      </button>
    </div>
  );
}
