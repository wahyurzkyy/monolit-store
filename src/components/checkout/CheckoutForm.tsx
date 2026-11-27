"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { useCart } from "@/hooks/useCart";
import { validateCheckout, type CheckoutInput } from "@/lib/checkout";
import { formatRupiah } from "@/lib/format";
import { isConfigured, site } from "@/data/site";
import { buildOrderMessage, waUrl } from "@/lib/whatsapp";
import { products } from "@/data/products";

const initial: CheckoutInput = {
  name: "",
  whatsapp: "",
  address: "",
  city: "",
  district: "",
  postalCode: "",
  note: "",
};

type Errors = Partial<Record<keyof CheckoutInput, string>>;

export function CheckoutForm() {
  const { lines, subtotal, clearCart } = useCart();
  const [form, setForm] = useState<CheckoutInput>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showCopy, setShowCopy] = useState(false);

  const message = buildOrderMessage({ lines, products, customer: form });
  const href = waUrl(site.whatsapp, message);
  const configured = isConfigured(site.whatsapp);

  const update = (key: keyof CheckoutInput, value: string) => {
    setForm((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => ({ ...previous, [key]: undefined }));
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (lines.length === 0) return;

    const nextErrors = validateCheckout(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstError = Object.keys(nextErrors)[0] as keyof CheckoutInput;
      document.getElementById(`field-${firstError}`)?.focus();
      return;
    }

    if (configured && href) {
      window.open(href, "_blank", "noopener,noreferrer");
      setSubmitted(true);
    } else {
      setShowCopy(true);
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (lines.length === 0 && !submitted) {
    return (
      <EmptyState
        title="Keranjang kosong"
        description="Tidak ada produk untuk di-checkout. Tambahkan produk dari katalog terlebih dahulu."
        action={
          <Button href="/produk" variant="outline">
            Lihat katalog
          </Button>
        }
      />
    );
  }

  if (submitted) {
    return (
      <div className="border border-line bg-paper p-8 text-center">
        <CheckCircle2 size={32} className="mx-auto text-lime" aria-hidden="true" />
        <h2 className="mt-4 font-display text-2xl uppercase tracking-display">
          Pesanan diteruskan
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
          WhatsApp telah dibuka di tab baru. Lanjutkan konfirmasi ketersediaan, ongkir, dan
          pembayaran bersama tim MONOLIT. Keranjang tetap tersimpan sampai kamu mengosongkannya.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button onClick={clearCart} variant="outline">
            Kosongkan keranjang
          </Button>
          <Button href="/produk" variant="outline">
            Lanjut belanja
          </Button>
        </div>
      </div>
    );
  }

  const field = (key: keyof CheckoutInput, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label htmlFor={`field-${key}`} className="font-mono text-[9px] uppercase tracking-[0.2em] text-concrete">
        {label}
      </label>
      <input
        id={`field-${key}`}
        value={form[key] ?? ""}
        onChange={(event) => update(key, event.target.value)}
        aria-invalid={Boolean(errors[key])}
        aria-describedby={errors[key] ? `error-${key}` : undefined}
        className="mt-2 w-full border border-line bg-paper px-3 py-2.5 text-sm outline-none transition-colors focus:border-ink aria-[invalid=true]:border-red-700"
        {...props}
      />
      {errors[key] ? (
        <p id={`error-${key}`} className="mt-1.5 text-xs text-red-700">
          {errors[key]}
        </p>
      ) : null}
    </div>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
      <form onSubmit={submit} noValidate className="space-y-5 border border-line bg-paper p-6">
        <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-concrete">
          Data pengiriman
        </h2>

        {field("name", "Nama lengkap", { autoComplete: "name", required: true })}
        {field("whatsapp", "Nomor WhatsApp", {
          type: "tel",
          autoComplete: "tel",
          inputMode: "tel",
          required: true,
        })}
        {field("address", "Alamat lengkap", { autoComplete: "street-address", required: true })}
        <div className="grid gap-5 sm:grid-cols-2">
          {field("city", "Kota / Kabupaten", { autoComplete: "address-level2", required: true })}
          {field("district", "Kecamatan", { required: true })}
        </div>
        {field("postalCode", "Kode pos", {
          inputMode: "numeric",
          pattern: "\\d{5}",
          maxLength: 5,
          required: true,
        })}

        <div>
          <label
            htmlFor="field-note"
            className="font-mono text-[9px] uppercase tracking-[0.2em] text-concrete"
          >
            Catatan (opsional)
          </label>
          <textarea
            id="field-note"
            value={form.note ?? ""}
            onChange={(event) => update("note", event.target.value)}
            rows={4}
            className="mt-2 w-full border border-line bg-paper px-3 py-2.5 text-sm outline-none transition-colors focus:border-ink"
            placeholder="Ukuran cadangan, warna alternatif, atau instruksi pengiriman"
          />
        </div>

        {!configured ? (
          <p className="border border-line bg-bone p-3 text-xs leading-relaxed text-charcoal/75">
            Nomor WhatsApp MONOLIT belum diatur. Setelah kamu mengirim form, ringkasan pesanan
            akan ditampilkan untuk disalin dan dikirim manual.
          </p>
        ) : null}

        <Button type="submit" size="lg" className="w-full" disabled={lines.length === 0}>
          {configured ? "Kirim pesanan via WhatsApp" : "Buat ringkasan pesanan"}
        </Button>
      </form>

      <aside className="h-fit border border-line bg-paper p-6 lg:sticky lg:top-24">
        <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-concrete">
          Ringkasan pesanan
        </h2>
        <ul className="mt-5 divide-y divide-line">
          {lines.map((line) => {
            const product = products.find((item) => item.id === line.productId);
            if (!product) return null;
            return (
              <li key={`${line.productId}-${line.size}-${line.color}`} className="py-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium">{product.name}</p>
                    <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-concrete">
                      {product.sku} / {line.color} / {line.size} / {line.qty}x
                    </p>
                  </div>
                  <p className="shrink-0 font-mono text-xs tabular-nums">
                    {formatRupiah(product.price * line.qty)}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
        <dl className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
          <div className="flex items-center justify-between">
            <dt>Subtotal</dt>
            <dd className="font-mono tabular-nums">{formatRupiah(subtotal)}</dd>
          </div>
          <div className="flex items-center justify-between text-concrete">
            <dt>Ongkir</dt>
            <dd>Dikonfirmasi via WhatsApp</dd>
          </div>
          <div className="flex items-center justify-between border-t border-line pt-2 font-medium">
            <dt>Total</dt>
            <dd className="font-mono tabular-nums">{formatRupiah(subtotal)}</dd>
          </div>
        </dl>
      </aside>

      {showCopy ? (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/75 p-4">
          <div className="w-full max-w-xl border border-line bg-bone">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-concrete">
                Ringkasan pesanan
              </h2>
              <button
                type="button"
                onClick={() => setShowCopy(false)}
                aria-label="Tutup"
                className="p-1 text-charcoal transition-colors hover:text-ink"
              >
                ×
              </button>
            </div>
            <div className="space-y-4 p-5">
              <p className="text-sm leading-relaxed text-charcoal/75">
                Nomor WhatsApp MONOLIT belum diatur. Salin ringkasan pesanan di bawah dan kirim
                melalui kontak yang tersedia.
              </p>
              <pre className="max-h-72 overflow-auto border border-line bg-paper p-4 font-mono text-[11px] leading-relaxed text-ink whitespace-pre-wrap">
                {message}
              </pre>
              <div className="flex gap-3">
                <Button onClick={copy} variant="outline" className="flex-1">
                  {copied ? "Tersalin" : "Salin pesan"}
                </Button>
                <Button onClick={() => setShowCopy(false)} className="flex-1">
                  Tutup
                </Button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
