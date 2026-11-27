import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Product } from "@/types/product";

export function ProductRail({
  index,
  eyebrow,
  title,
  description,
  products,
  href = "/produk",
  linkLabel = "Lihat semua",
  priority = false,
  invert = false,
}: {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  products: Product[];
  href?: string;
  linkLabel?: string;
  priority?: boolean;
  invert?: boolean;
}) {
  return (
    <section className={invert ? "bg-ink py-16 lg:py-24" : "py-16 lg:py-24"}>
      <Container>
        <SectionHeading
          index={index}
          eyebrow={eyebrow}
          title={title}
          description={description}
          invert={invert}
          action={
            <Link
              href={href}
              className={
                invert
                  ? "inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-lime underline-offset-4 hover:underline"
                  : "inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] underline-offset-4 hover:underline"
              }
            >
              {linkLabel}
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 lg:grid-cols-4">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} priority={priority && index < 2} />
          ))}
        </div>
      </Container>
    </section>
  );
}
