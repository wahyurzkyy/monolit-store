"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { isConfigured, site } from "@/data/site";
import { buildProductMessage, waUrl } from "@/lib/whatsapp";
import type { Product } from "@/types/product";

export function ProductWhatsAppCTA({
  product,
  size,
  qty,
}: {
  product: Product;
  size: string;
  qty: number;
}) {
  const [open, setOpen] = useState(false);
  const message = buildProductMessage(product, size || product.sizes[0] || "All Size", qty);
  const href = waUrl(site.whatsapp, message);
  const configured = isConfigured(site.whatsapp);

  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (configured && href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="inline-flex w-full items-center justify-center gap-2 border border-line bg-paper px-6 py-3 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors hover:border-ink hover:bg-ink hover:text-bone"
      >
        <MessageCircle size={14} aria-hidden="true" />
        Tanya via WhatsApp
      </a>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex w-full items-center justify-center gap-2 border border-line bg-paper px-6 py-3 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors hover:border-ink hover:bg-ink hover:text-bone"
      >
        <MessageCircle size={14} aria-hidden="true" />
        Tanya via WhatsApp
      </button>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Nomor WhatsApp belum diatur"
        footer={
          <div className="p-4">
            <Button onClick={() => setOpen(false)} variant="outline" className="w-full">
              Tutup
            </Button>
          </div>
        }
      >
        <div className="space-y-4 p-5">
          <p className="text-sm leading-relaxed text-charcoal/75">
            Nomor WhatsApp MONOLIT belum diatur di konfigurasi. Salin ringkasan pesanan di bawah
            dan kirim melalui kontak yang tersedia.
          </p>
          <pre className="max-h-64 overflow-auto border border-line bg-paper p-4 font-mono text-[11px] leading-relaxed text-ink whitespace-pre-wrap">
            {message}
          </pre>
          <Button onClick={copy} variant="outline" className="w-full">
            {copied ? "Tersalin" : "Salin pesan"}
          </Button>
        </div>
      </Dialog>
    </>
  );
}
