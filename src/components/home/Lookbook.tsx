import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getProductBySlug } from "@/data/products";
import { cn } from "@/lib/cn";

const entries = [
  {
    slug: "paradox-oversized-tee",
    className: "col-span-2 aspect-[4/3] lg:col-span-7 lg:aspect-[16/10]",
  },
  {
    slug: "believe-hoodie",
    className: "col-span-2 aspect-[16/10] lg:col-span-5 lg:aspect-[4/5]",
  },
  {
    slug: "offline-boxy-tee",
    className: "col-span-1 aspect-square lg:col-span-3",
  },
  {
    slug: "thrive-cap",
    className: "col-span-1 aspect-square lg:col-span-3",
  },
  {
    slug: "rebirth-tote",
    className: "col-span-1 aspect-square lg:col-span-3",
  },
  {
    slug: "eternal-oversized-tee",
    className: "col-span-1 aspect-square lg:col-span-3",
  },
];

export function Lookbook() {
  const items = entries.flatMap((entry) => {
    const product = getProductBySlug(entry.slug);
    return product ? [{ ...entry, product }] : [];
  });

  return (
    <section className="py-16 lg:py-24">
      <Container>
        <SectionHeading
          index="05"
          eyebrow="Lookbook"
          title="Bentuk & detail."
          description="Detail bahan, jahitan, dan grafis dari DROP 01 — difoto di studio dengan cahaya yang sama."
          action={
            <Link
              href="/produk"
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] underline-offset-4 hover:underline"
            >
              Lihat semua item
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-12">
          {items.map(({ product, className }, index) => (
            <Link
              key={product.id}
              href={`/produk/${product.slug}`}
              className={cn(
                "group relative block overflow-hidden border border-line bg-[#d8d5ce]",
                className,
              )}
            >
              <Image
                src={product.images[0]}
                alt={`${product.name} warna ${product.colors[0]}, detail produk`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
              />
              <div className="absolute inset-0 bg-ink/0 transition-colors duration-300 group-hover:bg-ink/25" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-bone opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-lime">
                    {String(index + 1).padStart(2, "0")} / {product.sku}
                  </p>
                  <p className="mt-1 font-display text-xl uppercase leading-none tracking-display">
                    {product.name}
                  </p>
                </div>
                <ArrowUpRight size={16} aria-hidden="true" className="shrink-0" />
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
