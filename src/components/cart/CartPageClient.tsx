"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CartLineItem } from "@/components/cart/CartLineItem";
import { EmptyState } from "@/components/ui/EmptyState";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useCart } from "@/hooks/useCart";
import { lineKey } from "@/lib/cart";
import { formatRupiah } from "@/lib/format";

export function CartPageClient() {
  const { lines, subtotal, count, hydrated } = useCart();

  return (
    <section className="py-10 lg:py-16">
      <Container>
        <SectionHeading
          index="01"
          eyebrow="Keranjang"
          title="Belanjaanmu."
          description="Periksa kembali item, ukuran, dan jumlah sebelum lanjut ke checkout."
        />

        {!hydrated ? (
          <p className="mt-8 text-sm text-concrete">Memuat keranjang…</p>
        ) : lines.length === 0 ? (
          <div className="mt-8">
            <EmptyState
              icon={<ShoppingBag size={28} aria-hidden="true" />}
              title="Keranjang kosong"
              description="Belum ada produk di keranjang. Mulai dari DROP 01 dan pilih ukuranmu."
              action={
                <Button href="/produk" variant="outline">
                  Lihat katalog
                </Button>
              }
            />
          </div>
        ) : (
          <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
            <div className="border border-line bg-paper">
              <div className="divide-y divide-line px-5">
                {lines.map((line) => (
                  <CartLineItem key={lineKey(line)} line={line} />
                ))}
              </div>
            </div>

            <aside className="h-fit border border-line bg-paper p-6 lg:sticky lg:top-24">
              <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-concrete">
                Ringkasan
              </h2>
              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <dt>Subtotal ({count} item)</dt>
                  <dd aria-live="polite" className="font-mono tabular-nums">
                    {formatRupiah(subtotal)}
                  </dd>
                </div>
                <div className="flex items-center justify-between text-concrete">
                  <dt>Ongkir</dt>
                  <dd>Dikonfirmasi via WhatsApp</dd>
                </div>
                <div className="flex items-center justify-between border-t border-line pt-3 font-medium">
                  <dt>Total</dt>
                  <dd className="font-mono tabular-nums">{formatRupiah(subtotal)}</dd>
                </div>
              </dl>

              <p className="mt-5 text-[11px] leading-relaxed text-charcoal/70">
                Pembayaran dilakukan melalui transfer bank atau e-wallet dan dikonfirmasi manual.
                Website tidak memproses pembayaran otomatis.
              </p>

              <Button href="/checkout" size="lg" className="mt-6 w-full">
                Lanjut ke checkout
              </Button>
              <Link
                href="/produk"
                className="mt-3 block text-center font-mono text-[10px] uppercase tracking-[0.18em] text-concrete underline underline-offset-4 hover:text-ink"
              >
                Lanjut belanja
              </Link>
            </aside>
          </div>
        )}
      </Container>
    </section>
  );
}
