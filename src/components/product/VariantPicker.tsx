"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/hooks/useCart";
import { Button } from "@/components/ui/Button";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { Price } from "@/components/ui/Price";
import type { Product } from "@/types/product";

export function VariantPicker({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [size, setSize] = useState<string>(
    product.sizes.length === 1 ? product.sizes[0] : "",
  );
  const [qty, setQty] = useState(1);
  const soldOut = product.stock <= 0;

  useEffect(() => {
    setQty(1);
  }, [product.id]);

  const maxQty = Math.min(product.stock, 20);
  const canAdd = !soldOut && size !== "" && qty > 0;

  const submit = () => {
    if (!canAdd) return;
    addItem(product.id, size, product.colors[0], qty);
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-concrete">
          Warna
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {product.colors.map((color) => (
            <span
              key={color}
              className="border border-ink bg-ink px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-bone"
            >
              {color}
            </span>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between">
          <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-concrete">
            Ukuran {product.sizes.length > 1 ? "(wajib dipilih)" : ""}
          </p>
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-concrete">
            {product.stock > 0 ? `${product.stock} tersedia` : "Habis"}
          </span>
        </div>
        <div className="mt-2 grid grid-cols-4 gap-2">
          {product.sizes.map((option) => {
            const selected = size === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setSize(option)}
                disabled={soldOut}
                aria-pressed={selected}
                className={
                  selected
                    ? "border border-ink bg-ink px-2 py-2.5 text-center font-mono text-[11px] uppercase tracking-[0.12em] text-bone"
                    : "border border-line bg-paper px-2 py-2.5 text-center font-mono text-[11px] uppercase tracking-[0.12em] transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-40"
                }
              >
                {option === "All Size" ? "All" : option}
              </button>
            );
          })}
        </div>
      </div>

      {!soldOut ? (
        <div className="flex items-center justify-between gap-4">
          <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-concrete">
            Jumlah
          </p>
          <QuantityStepper
            value={qty}
            onChange={setQty}
            max={maxQty}
            min={1}
            label={product.name}
          />
        </div>
      ) : null}

      <div className="border-t border-line pt-5">
        <Price value={product.price} compareAt={product.compareAtPrice} size="lg" />
        <p className="mt-1 text-[11px] leading-relaxed text-charcoal/70">
          {soldOut
            ? "Produk ini sedang habis. Hubungi kami melalui halaman kontak untuk menanyakan ketersediaan berikutnya."
            : "Harga per item. Ongkir dikonfirmasi via WhatsApp sebelum pembayaran."}
        </p>
      </div>

      <Button
        onClick={submit}
        disabled={!canAdd}
        size="lg"
        className="w-full"
      >
        {soldOut
          ? "Stok habis"
          : size === ""
            ? "Pilih ukuran dulu"
            : "Tambah ke keranjang"}
      </Button>

      {soldOut ? null : (
        <p className="text-center font-mono text-[9px] uppercase tracking-[0.16em] text-concrete">
          Gratis konsultasi ukuran melalui WhatsApp
        </p>
      )}
    </div>
  );
}
