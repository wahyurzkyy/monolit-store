import { CATEGORY_SLUGS, type CategorySlug } from "@/types/product";
import type { CatalogFilters, SortKey } from "./catalog";

export type CatalogSearchParams = Record<string, string | string[] | undefined>;

const SORTS: SortKey[] = ["terbaru", "harga-asc", "harga-desc", "nama"];

function single(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function toNumber(value: string | undefined): number | undefined {
  if (!value) return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : undefined;
}

function toList(value: string | undefined): string[] {
  return value ? value.split(",").map((item) => item.trim()).filter(Boolean) : [];
}

export function parseCatalogSearchParams(params: CatalogSearchParams): {
  filters: CatalogFilters;
  sort: SortKey;
} {
  const category = single(params.kategori);
  const sort = single(params.sort);
  const minPrice = toNumber(single(params.min));
  const maxPrice = toNumber(single(params.max));

  return {
    filters: {
      q: single(params.q)?.trim() || undefined,
      category: CATEGORY_SLUGS.includes(category as CategorySlug)
        ? (category as CategorySlug)
        : undefined,
      minPrice: minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice ? undefined : minPrice,
      maxPrice: minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice ? undefined : maxPrice,
      sizes: toList(single(params.ukuran)),
      colors: toList(single(params.warna)),
      inStock: single(params.stok) === "1",
    },
    sort: SORTS.includes(sort as SortKey) ? (sort as SortKey) : "terbaru",
  };
}
