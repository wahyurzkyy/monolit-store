"use client";

import { ShoppingBag } from "lucide-react";
import { CartLineItem } from "@/components/cart/CartLineItem";
import { Button } from "@/components/ui/Button";
import { Drawer } from "@/components/ui/Drawer";
import { EmptyState } from "@/components/ui/EmptyState";
import { useCart } from "@/hooks/useCart";
import { lineKey } from "@/lib/cart";
import { formatRupiah } from "@/lib/format";

export function CartDrawer() {
  const { lines, isOpen, closeCart, subtotal, count, hydrated } = useCart();

  return (
    <Drawer
      open={isOpen}
      onClose={closeCart}
      title={`Keranjang${count > 0 ? ` (${count})` : ""}`}
      footer={
        lines.length > 0 ? (
          <div className="p-5">
            <div className="flex items-center justify-between text-sm">
              <span>Subtotal</span>
              <span aria-live="polite" className="font-mono tabular-nums">
                {formatRupiah(subtotal)}
              </span>
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-concrete">
              Ongkir dikonfirmasi via WhatsApp sebelum pembayaran.
            </p>
            <Button href="/checkout" onClick={closeCart} size="lg" className="mt-4 w-full">
              Checkout
            </Button>
            <Button
              href="/keranjang"
              onClick={closeCart}
              variant="outline"
              className="mt-2 w-full"
            >
              Lihat keranjang
            </Button>
          </div>
        ) : undefined
      }
    >
      {!hydrated ? (
        <p className="p-5 text-sm text-concrete">Memuat keranjang…</p>
      ) : lines.length === 0 ? (
        <div className="p-5">
          <EmptyState
            icon={<ShoppingBag size={28} aria-hidden="true" />}
            title="Keranjang kosong"
            description="Belum ada produk di keranjang. Mulai dari DROP 01 dan pilih ukuranmu."
            action={
              <Button href="/produk" onClick={closeCart} variant="outline">
                Lihat katalog
              </Button>
            }
          />
        </div>
      ) : (
        <div className="divide-y divide-line px-5">
          {lines.map((line) => (
            <CartLineItem key={lineKey(line)} line={line} />
          ))}
        </div>
      )}
    </Drawer>
  );
}
