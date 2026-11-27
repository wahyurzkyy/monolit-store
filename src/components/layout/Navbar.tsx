"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, ShoppingBag } from "lucide-react";
import { CategoryMenu } from "@/components/layout/CategoryMenu";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { SearchDialog } from "@/components/layout/SearchDialog";
import { useCart } from "@/hooks/useCart";
import { cn } from "@/lib/cn";

const links = [
  { href: "/", label: "Beranda", match: (path: string) => path === "/" },
  { href: "/produk", label: "Produk", match: (path: string) => path.startsWith("/produk") },
];

const trailingLinks = [
  { href: "/tentang", label: "Tentang" },
  { href: "/kontak", label: "Kontak" },
];

function NavLink({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative py-2 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors",
        active ? "text-ink" : "text-charcoal/65 hover:text-ink",
      )}
    >
      {label}
      {active ? (
        <span className="absolute inset-x-0 bottom-0 h-px bg-lime" aria-hidden="true" />
      ) : null}
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const { count, hydrated, openCart } = useCart();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-bone/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:h-[72px] lg:px-12">
          <div className="flex items-center gap-7">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Buka menu"
              className="flex h-10 w-9 items-center justify-start lg:hidden"
            >
              <Menu size={21} aria-hidden="true" />
            </button>

            <Link href="/" className="flex items-center gap-2" aria-label="MONOLIT, beranda">
              <span className="block h-2.5 w-2.5 bg-lime" aria-hidden="true" />
              <span className="font-display text-[26px] uppercase leading-none tracking-display">
                MONOLIT
              </span>
            </Link>

            <nav aria-label="Navigasi utama" className="hidden items-center gap-6 lg:flex">
              {links.map((link) => (
                <NavLink
                  key={link.href}
                  href={link.href}
                  label={link.label}
                  active={link.match(pathname)}
                />
              ))}
              <span
                className={cn(
                  "font-mono text-[10px] uppercase tracking-[0.2em]",
                  pathname.startsWith("/kategori") ? "text-ink" : "text-charcoal/65",
                )}
              >
                <CategoryMenu />
              </span>
              {trailingLinks.map((link) => (
                <NavLink
                  key={link.href}
                  href={link.href}
                  label={link.label}
                  active={pathname.startsWith(link.href)}
                />
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Cari produk"
              className="flex h-10 w-10 items-center justify-center transition-colors hover:text-concrete"
            >
              <Search size={19} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={openCart}
              aria-label={`Buka keranjang${hydrated && count > 0 ? `, ${count} item` : ""}`}
              className="relative flex h-10 w-10 items-center justify-center transition-colors hover:text-concrete"
            >
              <ShoppingBag size={19} aria-hidden="true" />
              {hydrated && count > 0 ? (
                <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center bg-lime px-1 font-mono text-[9px] leading-none text-ink">
                  {count}
                </span>
              ) : null}
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onSearch={() => setSearchOpen(true)}
      />
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
