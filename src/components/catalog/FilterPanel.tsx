"use client";

import { categories } from "@/data/categories";
import { products } from "@/data/products";
import type { CatalogFilters } from "@/lib/catalog";
import { colorHex } from "@/lib/colors";
import { formatRupiah } from "@/lib/format";
import { cn } from "@/lib/cn";
import type { CategorySlug } from "@/types/product";

const allSizes = Array.from(new Set(products.flatMap((product) => product.sizes)));
const allColors = Array.from(new Set(products.flatMap((product) => product.colors)));
const maxProductPrice = Math.max(...products.map((product) => product.price));

export function FilterPanel({
  idPrefix,
  filters,
  lockedCategory,
  onChange,
  onToggle,
  onReset,
}: {
  idPrefix: string;
  filters: CatalogFilters;
  lockedCategory?: CategorySlug;
  onChange: (patch: Partial<CatalogFilters>) => void;
  onToggle: (key: "sizes" | "colors", value: string) => void;
  onReset: () => void;
}) {
  const numberValue = (value: string): number | undefined => {
    if (value.trim() === "") return undefined;
    const parsed = Number(value);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : undefined;
  };

  return (
    <div className="space-y-7">
      {!lockedCategory ? (
        <fieldset>
          <legend className="font-mono text-[10px] uppercase tracking-[0.22em] text-concrete">
            Kategori
          </legend>
          <div className="mt-3 space-y-1.5">
            <label className="flex cursor-pointer items-center gap-2.5 py-1 text-sm">
              <input
                type="radio"
                name={`${idPrefix}-kategori`}
                checked={!filters.category}
                onChange={() => onChange({ category: undefined })}
                className="h-3.5 w-3.5 accent-[#111111]"
              />
              Semua kategori
            </label>
            {categories.map((category) => {
              const count = products.filter((product) => product.category === category.slug).length;
              return (
                <label
                  key={category.slug}
                  className="flex cursor-pointer items-center justify-between gap-2 py-1 text-sm"
                >
                  <span className="flex items-center gap-2.5">
                    <input
                      type="radio"
                      name={`${idPrefix}-kategori`}
                      checked={filters.category === category.slug}
                      onChange={() => onChange({ category: category.slug })}
                      className="h-3.5 w-3.5 accent-[#111111]"
                    />
                    {category.name}
                  </span>
                  <span className="font-mono text-[9px] text-concrete">{count}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      ) : null}

      <fieldset className="border-t border-line pt-6">
        <legend className="font-mono text-[10px] uppercase tracking-[0.22em] text-concrete">
          Harga
        </legend>
        <div className="mt-3 flex items-center gap-2">
          <div className="min-w-0 flex-1">
            <label htmlFor={`${idPrefix}-min`} className="sr-only">
              Harga minimum
            </label>
            <input
              id={`${idPrefix}-min`}
              type="number"
              min={0}
              step={10000}
              inputMode="numeric"
              value={filters.minPrice ?? ""}
              onChange={(event) => onChange({ minPrice: numberValue(event.target.value) })}
              placeholder="Min"
              className="w-full border border-line bg-paper px-2.5 py-2 font-mono text-[11px] outline-none focus:border-ink"
            />
          </div>
          <span className="text-concrete">—</span>
          <div className="min-w-0 flex-1">
            <label htmlFor={`${idPrefix}-max`} className="sr-only">
              Harga maksimum
            </label>
            <input
              id={`${idPrefix}-max`}
              type="number"
              min={0}
              step={10000}
              inputMode="numeric"
              value={filters.maxPrice ?? ""}
              onChange={(event) => onChange({ maxPrice: numberValue(event.target.value) })}
              placeholder={`${maxProductPrice}`}
              className="w-full border border-line bg-paper px-2.5 py-2 font-mono text-[11px] outline-none focus:border-ink"
            />
          </div>
        </div>
        <p className="mt-2 font-mono text-[9px] text-concrete">
          Contoh: 100000 – {formatRupiah(maxProductPrice)}
        </p>
      </fieldset>

      <fieldset className="border-t border-line pt-6">
        <legend className="font-mono text-[10px] uppercase tracking-[0.22em] text-concrete">
          Ukuran
        </legend>
        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {allSizes.map((size) => {
            const checked = filters.sizes?.includes(size) ?? false;
            return (
              <label
                key={size}
                className={cn(
                  "flex cursor-pointer items-center justify-center border px-2 py-2 text-center font-mono text-[10px] uppercase tracking-[0.12em] transition-colors",
                  checked
                    ? "border-ink bg-ink text-bone"
                    : "border-line bg-paper hover:border-ink",
                )}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggle("sizes", size)}
                  className="sr-only"
                />
                {size === "All Size" ? "All" : size}
              </label>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="border-t border-line pt-6">
        <legend className="font-mono text-[10px] uppercase tracking-[0.22em] text-concrete">
          Warna
        </legend>
        <div className="mt-3 space-y-1.5">
          {allColors.map((color) => {
            const checked = filters.colors?.includes(color) ?? false;
            return (
              <label
                key={color}
                className="flex cursor-pointer items-center justify-between gap-2 py-1 text-sm"
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggle("colors", color)}
                    className="h-3.5 w-3.5 accent-[#111111]"
                  />
                  <span
                    className="h-3 w-3 border border-ink/20"
                    style={{ backgroundColor: colorHex(color) }}
                    aria-hidden="true"
                  />
                  {color}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="border-t border-line pt-6">
        <label className="flex cursor-pointer items-center justify-between gap-3 text-sm">
          Hanya produk tersedia
          <input
            type="checkbox"
            checked={filters.inStock ?? false}
            onChange={(event) => onChange({ inStock: event.target.checked })}
            className="h-4 w-4 accent-[#111111]"
          />
        </label>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="w-full border border-line px-3 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors hover:border-ink hover:bg-paper"
      >
        Reset filter
      </button>
    </div>
  );
}
