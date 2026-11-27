"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { cn } from "@/lib/cn";

export function CategoryMenu({ onNavigate }: { onNavigate?: () => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((value) => !value)}
        className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-ink transition-colors hover:text-concrete"
      >
        Kategori
        <ChevronDown
          size={13}
          aria-hidden="true"
          className={cn("transition-transform duration-200", open && "rotate-180")}
        />
      </button>

      {open ? (
        <div className="absolute left-0 top-full z-50 mt-4 w-72 border border-line bg-bone p-2 shadow-2xl">
          <Link
            href="/produk"
            onClick={() => {
              setOpen(false);
              onNavigate?.();
            }}
            className="flex items-center justify-between px-3 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors hover:bg-paper"
          >
            Semua Produk
            <span className="text-concrete">{products.length}</span>
          </Link>
          <div className="my-1 border-t border-line" />
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/kategori/${category.slug}`}
              onClick={() => {
                setOpen(false);
                onNavigate?.();
              }}
              className="flex items-center justify-between px-3 py-2.5 text-sm transition-colors hover:bg-paper"
            >
              {category.name}
              <span className="font-mono text-[9px] text-concrete">
                {products.filter((product) => product.category === category.slug).length}
              </span>
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}
