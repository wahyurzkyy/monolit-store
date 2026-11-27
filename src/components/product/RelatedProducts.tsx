import { ProductCard } from "@/components/product/ProductCard";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getProductsByCategory, getProductBySlug, products } from "@/data/products";
import type { Product } from "@/types/product";

export function RelatedProducts({ product }: { product: Product }) {
  const sameCategory = getProductsByCategory(product.category).filter(
    (item) => item.id !== product.id,
  );
  const fallback = products.filter(
    (item) => item.id !== product.id && !sameCategory.some((same) => same.id === item.id),
  );
  const related = [...sameCategory, ...fallback].slice(0, 4);

  if (related.length === 0) return null;

  return (
    <section className="border-t border-line py-16 lg:py-24">
      <Container>
        <SectionHeading
          index="07"
          eyebrow="Produk Terkait"
          title="Lengkapkan look."
          description={`Item lain dari kategori ${product.category} dan koleksi DROP 01 yang cocok dipadukan dengan ${product.name}.`}
        />
        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-9 md:grid-cols-3 xl:grid-cols-4">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </Container>
    </section>
  );
}
