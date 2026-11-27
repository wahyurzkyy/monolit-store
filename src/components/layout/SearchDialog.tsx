"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { products } from "@/data/products";
import { searchProducts } from "@/lib/catalog";
import { formatRupiah } from "@/lib/format";
import { Dialog } from "@/components/ui/Dialog";

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const trimmed = query.trim();

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  const matches = trimmed ? searchProducts(products, trimmed) : [];
  const suggestions = products.filter((product) => product.isNew).slice(0, 4);
  const visible = trimmed ? matches.slice(0, 6) : suggestions;

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!trimmed) return;
    router.push(`/produk?q=${encodeURIComponent(trimmed)}`);
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Pencarian"
      className="sm:max-w-2xl"
      footer={
        <div className="flex items-center justify-between gap-4 px-5 py-4">
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-concrete">
            {trimmed ? `${matches.length} produk ditemukan` : "15 produk dalam DROP 01"}
          </p>
          <Link
            href={trimmed ? `/produk?q=${encodeURIComponent(trimmed)}` : "/produk"}
            onClick={onClose}
            className="font-mono text-[10px] uppercase tracking-[0.18em] underline underline-offset-4 hover:text-concrete"
          >
            {trimmed ? "Lihat semua hasil" : "Lihat semua produk"}
          </Link>
        </div>
      }
    >
      <form onSubmit={submit} role="search" className="border-b border-line">
        <div className="flex items-center gap-3 px-5 py-4">
          <Search size={18} className="shrink-0 text-concrete" aria-hidden="true" />
          <label htmlFor="search-input" className="sr-only">
            Cari produk berdasarkan nama, kategori, SKU, atau warna
          </label>
          <input
            id="search-input"
            data-autofocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari nama, kategori, SKU, atau warna"
            autoComplete="off"
            className="w-full bg-transparent text-sm outline-none placeholder:text-concrete"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Hapus kata kunci"
              className="shrink-0 p-1 text-concrete hover:text-ink"
            >
              <X size={16} aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </form>

      <div className="px-5 py-5">
        <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-concrete">
          {trimmed ? "Hasil pencarian" : "Baru di DROP 01"}
        </p>

        {visible.length > 0 ? (
          <ul className="mt-3 divide-y divide-line">
            {visible.map((product) => (
              <li key={product.id}>
                <Link
                  href={`/produk/${product.slug}`}
                  onClick={onClose}
                  className="group flex items-center gap-4 py-3"
                >
                  <Image
                    src={product.images[0]}
                    alt={`${product.name} warna ${product.colors[0]}`}
                    width={64}
                    height={64}
                    sizes="64px"
                    className="h-16 w-16 shrink-0 object-cover"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-concrete">
                      {product.sku} / {product.colors[0]}
                    </span>
                    <span className="mt-1 block truncate text-sm font-medium transition-colors group-hover:text-concrete">
                      {product.name}
                    </span>
                    <span className="mt-1 block font-mono text-xs tabular-nums">
                      {formatRupiah(product.price)}
                    </span>
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-concrete">
                    Lihat
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="py-12 text-center">
            <p className="font-display text-2xl uppercase tracking-display">Tidak ditemukan</p>
            <p className="mt-2 text-sm text-charcoal/70">
              Produk yang kamu cari belum ditemukan. Coba nama, kategori, SKU, atau warna lain.
            </p>
          </div>
        )}
      </div>
    </Dialog>
  );
}
