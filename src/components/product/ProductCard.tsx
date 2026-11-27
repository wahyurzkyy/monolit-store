"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Price } from "@/components/ui/Price";
import { useCart } from "@/hooks/useCart";
import { cn } from "@/lib/cn";
import type { Product } from "@/types/product";

type CardBadge = { label: string; tone: "new" | "sale" | "featured" | "soldout" };

function badgesFor(product: Product): CardBadge[] {
  if (product.stock <= 0) return [{ label: "Habis", tone: "soldout" }];

  const badges: CardBadge[] = [];
  if (product.isNew) badges.push({ label: "Baru", tone: "new" });
  if (product.compareAtPrice) badges.push({ label: "Diskon", tone: "sale" });
  if (product.isFeatured) badges.push({ label: "Pilihan Kami", tone: "featured" });
  return badges.slice(0, 2);
}

export function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  const { addItem } = useCart();
  const soldOut = product.stock <= 0;
  const singleSize = product.sizes.length === 1;
  const badges = badgesFor(product);

  return (
    <article className="group">
      <Link
        href={`/produk/${product.slug}`}
        className="relative block aspect-square overflow-hidden border border-line bg-[#d8d5ce]"
        aria-label={`Lihat ${product.name}`}
      >
        <Image
          src={product.images[0]}
          alt={`${product.name} warna ${product.colors[0]}, tampak depan`}
          fill
          priority={priority}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className={cn(
            "object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]",
            soldOut && "opacity-60 grayscale",
          )}
        />
        <div className="absolute left-2.5 top-2.5 flex flex-wrap gap-1.5">
          {badges.map((badge) => (
            <Badge key={badge.label} tone={badge.tone}>
              {badge.label}
            </Badge>
          ))}
        </div>
        <span className="pointer-events-none absolute inset-x-0 bottom-0 hidden translate-y-full bg-ink/90 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.2em] text-bone transition-transform duration-300 group-hover:translate-y-0 lg:block">
          Lihat produk
        </span>
      </Link>

      <div className="mt-3 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-concrete">
            {product.sku} / {product.colors[0]}
          </p>
          <h3 className="mt-1 truncate text-sm font-medium leading-snug">
            <Link href={`/produk/${product.slug}`} className="hover:underline">
              {product.name}
            </Link>
          </h3>
          <Price value={product.price} compareAt={product.compareAtPrice} size="sm" className="mt-1" />
        </div>

        {soldOut ? (
          <span className="flex h-8 shrink-0 items-center border border-line px-2 font-mono text-[9px] uppercase tracking-[0.16em] text-concrete">
            Habis
          </span>
        ) : singleSize ? (
          <button
            type="button"
            onClick={() => addItem(product.id, product.sizes[0], product.colors[0], 1)}
            aria-label={`Tambah ${product.name} ke keranjang`}
            title="Tambah ke keranjang"
            className="flex h-8 w-8 shrink-0 items-center justify-center border border-line bg-paper transition-colors hover:border-ink hover:bg-ink hover:text-bone"
          >
            <Plus size={14} aria-hidden="true" />
          </button>
        ) : (
          <Link
            href={`/produk/${product.slug}`}
            aria-label={`Pilih ukuran ${product.name}`}
            title="Pilih ukuran"
            className="flex h-8 w-8 shrink-0 items-center justify-center border border-line bg-paper transition-colors hover:border-ink hover:bg-ink hover:text-bone"
          >
            <Plus size={14} aria-hidden="true" />
          </Link>
        )}
      </div>
    </article>
  );
}
