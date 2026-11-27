"use client";

import { createPortal } from "react-dom";
import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";
import { categories } from "@/data/categories";
import { isConfigured, site } from "@/data/site";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { buildContactMessage, waUrl } from "@/lib/whatsapp";

const primaryLinks = [
  { href: "/", label: "Beranda" },
  { href: "/produk", label: "Produk" },
  { href: "/tentang", label: "Tentang" },
  { href: "/kontak", label: "Kontak" },
  { href: "/faq", label: "FAQ" },
];

export function MobileMenu({
  open,
  onClose,
  onSearch,
}: {
  open: boolean;
  onClose: () => void;
  onSearch: () => void;
}) {
  useLockBodyScroll(open);
  const ref = useFocusTrap<HTMLDivElement>(open, onClose);
  const waHref = waUrl(site.whatsapp, buildContactMessage());

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div className="fixed inset-0 z-[75] bg-bone">
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label="Menu utama"
        className="flex h-full flex-col"
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-5">
          <Link href="/" onClick={onClose} className="flex items-center gap-2">
            <span className="block h-2.5 w-2.5 bg-lime" aria-hidden="true" />
            <span className="font-display text-2xl uppercase tracking-display">MONOLIT</span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup menu"
            className="flex h-10 w-10 items-center justify-center"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto">
          <nav aria-label="Navigasi utama" className="px-5 pt-6">
            <ul>
              {primaryLinks.map((link, index) => (
                <li key={link.href} className="border-b border-line">
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className="flex items-baseline justify-between py-3.5"
                  >
                    <span className="font-display text-4xl uppercase leading-none tracking-display">
                      {link.label}
                    </span>
                    <span className="font-mono text-[9px] text-concrete">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="px-5 py-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-concrete">
              Kategori
            </p>
            <ul className="mt-4 space-y-2">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/kategori/${category.slug}`}
                    onClick={onClose}
                    className="flex items-center justify-between border border-line px-3 py-3 text-sm transition-colors hover:border-ink"
                  >
                    {category.name}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="px-5 pb-8">
            <button
              type="button"
              onClick={() => {
                onClose();
                onSearch();
              }}
              className="flex w-full items-center gap-3 border border-ink bg-ink px-4 py-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-bone transition-colors hover:bg-lime hover:text-ink"
            >
              <Search size={15} aria-hidden="true" />
              Cari produk
            </button>
          </div>
        </div>

        <div className="shrink-0 border-t border-line px-5 py-5">
          {waHref ? (
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink underline underline-offset-4"
            >
              WhatsApp MONOLIT
            </a>
          ) : (
            <p className="text-xs text-concrete">
              Kontak belum diatur.{" "}
              <Link href="/kontak" onClick={onClose} className="underline underline-offset-4">
                Halaman kontak
              </Link>
            </p>
          )}
          {isConfigured(site.hours) ? (
            <p className="mt-2 text-xs text-concrete">{site.hours}</p>
          ) : null}
        </div>
      </div>
    </div>,
    document.body,
  );
}
