"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { getProductById } from "@/data/products";
import { useCart } from "@/hooks/useCart";
import { lineKey } from "@/lib/cart";
import { formatRupiah } from "@/lib/format";
import type { CartLine } from "@/types/cart";

export function CartLineItem({ line }: { line: CartLine }) {
  const { updateItem, removeItem } = useCart();
  const product = getProductById(line.productId);

  if (!product) return null;

  const key = lineKey(line);

  return (
    <div className="flex gap-3 py-4">
      <Link
        href={`/produk/${product.slug}`}
        className="relative h-20 w-20 shrink-0 overflow-hidden bg-[#d8d5ce]"
      >
        <Image
          src={product.images[0]}
          alt={`${product.name} warna ${line.color}`}
          fill
          sizes="80px"
          className="object-cover"
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <Link
              href={`/produk/${product.slug}`}
              className="block truncate text-sm font-medium hover:underline"
            >
              {product.name}
            </Link>
            <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-concrete">
              {product.sku} / {line.color} / {line.size}
            </p>
          </div>
          <button
            type="button"
            onClick={() => removeItem(key)}
            aria-label={`Hapus ${product.name} dari keranjang`}
            className="shrink-0 p-1 text-concrete transition-colors hover:text-ink"
          >
            <Trash2 size={15} aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center justify-between gap-2">
          <QuantityStepper
            value={line.qty}
            max={product.stock}
            onChange={(qty) => updateItem(key, qty)}
            label={product.name}
          />
          <p className="font-mono text-xs tabular-nums">
            {formatRupiah(product.price * line.qty)}
          </p>
        </div>
      </div>
    </div>
  );
}
