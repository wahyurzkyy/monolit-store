import Link from "next/link";
import { ArrowUpRight, AtSign, Mail, MapPin, MessageCircle } from "lucide-react";
import { categories } from "@/data/categories";
import { policyLinks } from "@/data/policies";
import { isConfigured, site } from "@/data/site";
import { buildContactMessage, waUrl } from "@/lib/whatsapp";

const navLinks = [
  { href: "/produk", label: "Semua Produk" },
  { href: "/tentang", label: "Tentang" },
  { href: "/kontak", label: "Kontak" },
  { href: "/faq", label: "FAQ" },
];

export function Footer() {
  const year = new Date().getFullYear();
  const waHref = waUrl(site.whatsapp, buildContactMessage());
  const instagramHandle = site.instagram.replace(/^@/, "");
  const instagramHref = isConfigured(instagramHandle)
    ? `https://instagram.com/${instagramHandle}`
    : null;

  return (
    <footer className="border-t border-bone/15 bg-ink text-bone">
      <div className="mx-auto w-full max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="block h-3 w-3 bg-lime" aria-hidden="true" />
              <span className="font-display text-3xl uppercase tracking-display">MONOLIT</span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-concrete">
              {site.description} DROP 01 dibuat untuk dipakai, bukan untuk disimpan di lemari.
            </p>
            <div className="mt-7 flex items-center gap-4">
              {waHref ? (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Hubungi MONOLIT via WhatsApp"
                  className="flex h-10 w-10 items-center justify-center border border-bone/20 transition-colors hover:border-lime hover:text-lime"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                </a>
              ) : null}
              {instagramHref ? (
                <a
                  href={instagramHref}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram MONOLIT"
                  className="flex h-10 w-10 items-center justify-center border border-bone/20 transition-colors hover:border-lime hover:text-lime"
                >
                  <AtSign size={16} aria-hidden="true" />
                </a>
              ) : null}
              {isConfigured(site.email) ? (
                <a
                  href={`mailto:${site.email}`}
                  aria-label="Email MONOLIT"
                  className="flex h-10 w-10 items-center justify-center border border-bone/20 transition-colors hover:border-lime hover:text-lime"
                >
                  <Mail size={16} aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.24em] text-concrete">
              Navigasi
            </h2>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-bone/85 transition-colors hover:text-lime"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.24em] text-concrete">
              Kategori
            </h2>
            <ul className="mt-5 space-y-3">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/kategori/${category.slug}`}
                    className="text-sm text-bone/85 transition-colors hover:text-lime"
                  >
                    {category.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.24em] text-concrete">
              Kontak
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-bone/85">
              {waHref ? (
                <li>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-lime"
                  >
                    <MessageCircle size={14} aria-hidden="true" />
                    WhatsApp
                  </a>
                </li>
              ) : null}
              {isConfigured(site.email) ? (
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="inline-flex items-center gap-2 transition-colors hover:text-lime"
                  >
                    <Mail size={14} aria-hidden="true" />
                    {site.email}
                  </a>
                </li>
              ) : null}
              {isConfigured(site.address) ? (
                <li className="flex items-start gap-2">
                  <MapPin size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{site.address}</span>
                </li>
              ) : null}
              {!waHref && !isConfigured(site.email) && !isConfigured(site.address) ? (
                <li className="text-concrete">
                  Kontak belum diatur.{" "}
                  <Link href="/kontak" className="underline underline-offset-4 hover:text-lime">
                    Lihat halaman kontak
                  </Link>
                  .
                </li>
              ) : null}
            </ul>
            <Link
              href="/produk"
              className="mt-7 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-lime transition-opacity hover:opacity-70"
            >
              Lihat koleksi
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-bone/15 pt-6 lg:flex-row lg:items-center lg:justify-between">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {policyLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="font-mono text-[9px] uppercase tracking-[0.18em] text-concrete transition-colors hover:text-bone"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-concrete">
            © {year} MONOLIT. Seluruh hak cipta dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
}
