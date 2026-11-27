"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { cn } from "@/lib/cn";
import type { Product } from "@/types/product";

export function ProductGallery({ product }: { product: Product }) {
  const [open, setOpen] = useState(false);
  const images = product.images.length > 0 ? product.images : [];
  const [index, setIndex] = useState(0);

  useLockBodyScroll(open);
  const ref = useFocusTrap<HTMLDivElement>(open, () => setOpen(false));

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key === "ArrowLeft") {
        setIndex((current) => (current === 0 ? images.length - 1 : current - 1));
      }
      if (event.key === "ArrowRight") {
        setIndex((current) => (current === images.length - 1 ? 0 : current + 1));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, images.length]);

  if (images.length === 0) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Perbesar gambar ${product.name}`}
        className="group relative block aspect-square w-full overflow-hidden border border-line bg-[#d8d5ce]"
      >
        <Image
          src={images[index]}
          alt={`${product.name} warna ${product.colors[0]}, tampak depan`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
        <span className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center border border-line bg-bone/90 transition-colors group-hover:bg-ink group-hover:text-bone">
          <Expand size={15} aria-hidden="true" />
        </span>
      </button>

      {images.length > 1 ? (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {images.map((image, thumbnailIndex) => (
            <button
              key={image}
              type="button"
              onClick={() => setIndex(thumbnailIndex)}
              aria-label={`Tampilkan gambar ${thumbnailIndex + 1}`}
              aria-current={thumbnailIndex === index}
              className={cn(
                "relative h-16 w-16 shrink-0 overflow-hidden border bg-[#d8d5ce]",
                thumbnailIndex === index ? "border-ink" : "border-line opacity-70 hover:opacity-100",
              )}
            >
              <Image
                src={image}
                alt={`${product.name} warna ${product.colors[0]}, gambar ${thumbnailIndex + 1}`}
                fill
                sizes="64px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      ) : null}

      {open && typeof document !== "undefined" ? (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-sm">
          <div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-label="Pratinjau gambar produk"
            className="relative max-h-[92vh] max-w-[92vw]"
          >
            <Image
              src={images[index]}
              alt={`${product.name} warna ${product.colors[0]}, tampak depan`}
              width={1024}
              height={1024}
              className="max-h-[85vh] w-auto max-w-full object-contain"
            />
            <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 p-3 text-bone">
              <p className="font-mono text-[9px] uppercase tracking-[0.2em]">
                {product.sku} / {product.colors[0]}
              </p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Tutup pratinjau"
                className="flex h-9 w-9 items-center justify-center bg-ink/70 transition-colors hover:bg-lime hover:text-ink"
              >
                <X size={17} aria-hidden="true" />
              </button>
            </div>
            {images.length > 1 ? (
              <>
                <button
                  type="button"
                  onClick={() => setIndex((current) => (current === 0 ? images.length - 1 : current - 1))}
                  aria-label="Gambar sebelumnya"
                  className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-ink/70 text-bone transition-colors hover:bg-lime hover:text-ink"
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIndex((current) => (current === images.length - 1 ? 0 : current + 1))}
                  aria-label="Gambar berikutnya"
                  className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-ink/70 text-bone transition-colors hover:bg-lime hover:text-ink"
                >
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}
