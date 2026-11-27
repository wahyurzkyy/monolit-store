"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { ActiveFilters, type FilterChip } from "@/components/catalog/ActiveFilters";
import { FilterPanel } from "@/components/catalog/FilterPanel";
import { SortSelect } from "@/components/catalog/SortSelect";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Dialog } from "@/components/ui/Dialog";
import { EmptyState } from "@/components/ui/EmptyState";
import { getCategory } from "@/data/categories";
import { products } from "@/data/products";
import {
  filterProducts,
  sortProducts,
  type CatalogFilters,
  type SortKey,
} from "@/lib/catalog";
import { parseCatalogSearchParams } from "@/lib/catalog-params";
import { formatRupiah } from "@/lib/format";
import type { Category, CategorySlug } from "@/types/product";

export function CatalogView({
  initialFilters,
  initialSort,
  lockedCategory,
  category,
}: {
  initialFilters: CatalogFilters;
  initialSort: SortKey;
  lockedCategory?: CategorySlug;
  category?: Category;
}) {
  const pathname = usePathname();
  const [filters, setFilters] = useState<CatalogFilters>(initialFilters);
  const [sort, setSort] = useState<SortKey>(initialSort);
  const [filterOpen, setFilterOpen] = useState(false);

  const effectiveFilters = useMemo(
    () => ({ ...filters, category: lockedCategory ?? filters.category }),
    [filters, lockedCategory],
  );

  const results = useMemo(
    () => sortProducts(filterProducts(products, effectiveFilters), sort),
    [effectiveFilters, sort],
  );

  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.q) params.set("q", filters.q);
    if (!lockedCategory && filters.category) params.set("kategori", filters.category);
    if (filters.minPrice !== undefined) params.set("min", String(filters.minPrice));
    if (filters.maxPrice !== undefined) params.set("max", String(filters.maxPrice));
    if (filters.sizes?.length) params.set("ukuran", filters.sizes.join(","));
    if (filters.colors?.length) params.set("warna", filters.colors.join(","));
    if (filters.inStock) params.set("stok", "1");
    if (sort !== "terbaru") params.set("sort", sort);

    const query = params.toString();
    window.history.replaceState(null, "", query ? `${pathname}?${query}` : pathname);
  }, [filters, sort, lockedCategory, pathname]);

  useEffect(() => {
    const onPopState = () => {
      const parsed = parseCatalogSearchParams(
        Object.fromEntries(new URLSearchParams(window.location.search)),
      );
      setFilters(parsed.filters);
      setSort(parsed.sort);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const update = (patch: Partial<CatalogFilters>) => {
    setFilters((previous) => ({ ...previous, ...patch }));
  };

  const toggle = (key: "sizes" | "colors", value: string) => {
    setFilters((previous) => {
      const list = previous[key] ?? [];
      return {
        ...previous,
        [key]: list.includes(value)
          ? list.filter((item) => item !== value)
          : [...list, value],
      };
    });
  };

  const reset = () => {
    setFilters({
      q: "",
      category: undefined,
      minPrice: undefined,
      maxPrice: undefined,
      sizes: [],
      colors: [],
      inStock: false,
    });
    setSort("terbaru");
  };

  const chips: FilterChip[] = [];
  if (filters.q) {
    chips.push({ key: "q", label: `Cari: “${filters.q}”`, onRemove: () => update({ q: "" }) });
  }
  if (!lockedCategory && filters.category) {
    chips.push({
      key: "kategori",
      label: `Kategori: ${getCategory(filters.category)?.shortName ?? filters.category}`,
      onRemove: () => update({ category: undefined }),
    });
  }
  if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
    chips.push({
      key: "harga",
      label: `Harga: ${
        filters.minPrice !== undefined ? formatRupiah(filters.minPrice) : "Rp0"
      } – ${filters.maxPrice !== undefined ? formatRupiah(filters.maxPrice) : "tanpa batas"}`,
      onRemove: () => update({ minPrice: undefined, maxPrice: undefined }),
    });
  }
  for (const size of filters.sizes ?? []) {
    chips.push({
      key: `ukuran-${size}`,
      label: `Ukuran: ${size}`,
      onRemove: () => toggle("sizes", size),
    });
  }
  for (const color of filters.colors ?? []) {
    chips.push({
      key: `warna-${color}`,
      label: `Warna: ${color}`,
      onRemove: () => toggle("colors", color),
    });
  }
  if (filters.inStock) {
    chips.push({
      key: "stok",
      label: "Hanya tersedia",
      onRemove: () => update({ inStock: false }),
    });
  }

  const title = category?.name ?? "Katalog Produk";
  const description =
    category?.description ??
    "15 item DROP 01. Kaos oversized, hoodie, boxy fit, topi, dan tote — semuanya dengan bahan dan potongan yang sama seriusnya.";
  const totalInScope = category
    ? products.filter((product) => product.category === category.slug).length
    : products.length;

  return (
    <>
      <section className="border-b border-line">
        <Container className="py-10 lg:py-16">
          <div className="flex items-start justify-between gap-8">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-concrete">
                {category ? "Kategori" : "Katalog"} / DROP 01
              </p>
              <h1 className="mt-4 font-display text-[clamp(3rem,8vw,7rem)] uppercase leading-[0.85] tracking-display">
                {title}
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-charcoal/70">
                {description}
              </p>
            </div>
            <p
              aria-hidden="true"
              className="hidden font-display text-[7rem] leading-none text-line lg:block"
            >
              {String(totalInScope).padStart(2, "0")}
            </p>
          </div>
        </Container>
      </section>

      <Container className="py-10 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-12">
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <FilterPanel
                idPrefix="desktop"
                filters={filters}
                lockedCategory={lockedCategory}
                onChange={update}
                onToggle={toggle}
                onReset={reset}
              />
            </div>
          </aside>

          <div className="min-w-0">
            <div className="flex items-center gap-2 border border-line bg-paper px-3">
              <Search size={15} className="shrink-0 text-concrete" aria-hidden="true" />
              <label htmlFor="catalog-q" className="sr-only">
                Cari produk
              </label>
              <input
                id="catalog-q"
                value={filters.q ?? ""}
                onChange={(event) => update({ q: event.target.value })}
                placeholder="Cari nama, SKU, atau warna"
                autoComplete="off"
                className="w-full bg-transparent py-2.5 text-sm outline-none placeholder:text-concrete"
              />
              {filters.q ? (
                <button
                  type="button"
                  onClick={() => update({ q: "" })}
                  aria-label="Hapus pencarian"
                  className="shrink-0 p-1 text-concrete hover:text-ink"
                >
                  <X size={15} aria-hidden="true" />
                </button>
              ) : null}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p aria-live="polite" className="font-mono text-[10px] uppercase tracking-[0.18em] text-concrete">
                {results.length} produk
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="lg:hidden"
                  onClick={() => setFilterOpen(true)}
                >
                  <SlidersHorizontal size={13} aria-hidden="true" />
                  Filter{chips.length > 0 ? ` (${chips.length})` : ""}
                </Button>
                <SortSelect value={sort} onChange={setSort} />
              </div>
            </div>

            {chips.length > 0 ? (
              <div className="mt-4">
                <ActiveFilters chips={chips} onReset={reset} />
              </div>
            ) : null}

            {filters.q ? (
              <p className="mt-4 text-sm text-concrete">
                Hasil untuk <span className="text-ink">“{filters.q}”</span>.
              </p>
            ) : null}

            {results.length > 0 ? (
              <ProductGrid products={results} className="mt-6" />
            ) : (
              <EmptyState
                className="mt-6"
                title="Produk tidak ditemukan"
                description="Kombinasi pencarian dan filter ini belum menghasilkan produk. Coba hapus beberapa filter atau gunakan kata kunci lain."
                action={
                  <Button variant="outline" onClick={reset}>
                    Reset filter
                  </Button>
                }
              />
            )}
          </div>
        </div>
      </Container>

      <Dialog
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        title={`Filter${chips.length > 0 ? ` (${chips.length})` : ""}`}
        footer={
          <div className="flex gap-2 p-4">
            <Button className="flex-1" onClick={() => setFilterOpen(false)}>
              Terapkan
            </Button>
            <Button variant="outline" onClick={reset}>
              Reset
            </Button>
          </div>
        }
      >
        <div className="p-5">
          <FilterPanel
            idPrefix="mobile"
            filters={filters}
            lockedCategory={lockedCategory}
            onChange={update}
            onToggle={toggle}
            onReset={reset}
          />
        </div>
      </Dialog>
    </>
  );
}
