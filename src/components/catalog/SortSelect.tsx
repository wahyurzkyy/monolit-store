"use client";

import { sortLabels, type SortKey } from "@/lib/catalog";

export function SortSelect({
  value,
  onChange,
}: {
  value: SortKey;
  onChange: (value: SortKey) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <label
        htmlFor="catalog-sort"
        className="hidden font-mono text-[9px] uppercase tracking-[0.18em] text-concrete sm:block"
      >
        Urutkan
      </label>
      <select
        id="catalog-sort"
        value={value}
        onChange={(event) => onChange(event.target.value as SortKey)}
        className="border border-line bg-paper px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] outline-none transition-colors hover:border-ink"
      >
        {(Object.keys(sortLabels) as SortKey[]).map((key) => (
          <option key={key} value={key}>
            {sortLabels[key]}
          </option>
        ))}
      </select>
    </div>
  );
}
