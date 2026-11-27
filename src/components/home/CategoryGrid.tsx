import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { categories } from "@/data/categories";
import { cn } from "@/lib/cn";

export function CategoryGrid() {
  return (
    <section className="py-16 lg:py-24">
      <Container>
        <SectionHeading
          index="01"
          eyebrow="Kategori"
          title="Pilih bentuknya."
          description="Lima kategori, satu bahasa: potongan tegas, bahan berat, dan detail yang tidak berlebihan."
          action={
            <Link
              href="/produk"
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] underline-offset-4 hover:underline"
            >
              Semua produk
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-12">
          {categories.map((category, index) => (
            <Link
              key={category.slug}
              href={`/kategori/${category.slug}`}
              className={cn(
                "group relative block overflow-hidden border border-line bg-[#d8d5ce]",
                index < 2
                  ? "col-span-2 aspect-[16/10] lg:col-span-6"
                  : "col-span-1 aspect-[4/5] lg:col-span-4 lg:aspect-square",
              )}
            >
              <Image
                src={category.image}
                alt={`Kategori ${category.name} MONOLIT`}
                fill
                sizes={
                  index < 2
                    ? "(max-width: 1024px) 100vw, 50vw"
                    : "(max-width: 1024px) 50vw, 33vw"
                }
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-ink/90 p-4 text-bone backdrop-blur-[1px]">
                <div className="min-w-0">
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-lime">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-1 font-display text-2xl uppercase leading-none tracking-display lg:text-3xl">
                    {category.shortName}
                  </h3>
                  <p className="mt-1.5 line-clamp-1 text-[11px] text-concrete">
                    {category.description}
                  </p>
                </div>
                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
