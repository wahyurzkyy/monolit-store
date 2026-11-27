import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Check } from "lucide-react";
import { Accordion } from "@/components/ui/Accordion";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Price } from "@/components/ui/Price";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductAccordion } from "@/components/product/ProductAccordion";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductWhatsAppCTA } from "@/components/product/ProductWhatsAppCTA";
import { RelatedProducts } from "@/components/product/RelatedProducts";
import { SizeGuideDialog } from "@/components/product/SizeGuideDialog";
import { VariantPicker } from "@/components/product/VariantPicker";
import { getProductBySlug, products } from "@/data/products";
import { categories, getCategory } from "@/data/categories";
import { site } from "@/data/site";
import { formatRupiah } from "@/lib/format";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Produk tidak ditemukan" };
  }

  const category = getCategory(product.category);

  return {
    title: product.name,
    description: `${product.description} Harga ${formatRupiah(product.price)}.`,
    alternates: { canonical: `/produk/${product.slug}` },
    openGraph: {
      title: `${product.name} — MONOLIT`,
      description: product.description,
      type: "website",
      images: [
        {
          url: product.images[0],
          width: 1024,
          height: 1024,
          alt: `${product.name} warna ${product.colors[0]}, tampak depan`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} — MONOLIT`,
      description: product.description,
      images: [product.images[0]],
    },
    other: {
      "product:price:amount": String(product.price),
      "product:price:currency": "IDR",
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const category = getCategory(product.category);
  const availability = product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images.map((image) => `${site.url}${image}`),
    description: product.description,
    sku: product.sku,
    brand: { "@type": "Brand", name: "MONOLIT" },
    category: category?.name,
    offers: {
      "@type": "Offer",
      url: `${site.url}/produk/${product.slug}`,
      priceCurrency: "IDR",
      price: product.price,
      availability,
      itemCondition: "https://schema.org/NewCondition",
    },
  };

  const badges = [];
  if (product.stock <= 0) badges.push({ label: "Habis", tone: "soldout" as const });
  else {
    if (product.isNew) badges.push({ label: "Baru", tone: "new" as const });
    if (product.compareAtPrice) badges.push({ label: "Diskon", tone: "sale" as const });
    if (product.isFeatured) badges.push({ label: "Pilihan Kami", tone: "featured" as const });
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="border-b border-line">
        <Container className="py-6 lg:py-8">
          <nav aria-label="Breadcrumb" className="font-mono text-[9px] uppercase tracking-[0.18em] text-concrete">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <a href="/" className="transition-colors hover:text-ink">
                  Beranda
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <a href="/produk" className="transition-colors hover:text-ink">
                  Produk
                </a>
              </li>
              {category ? (
                <>
                  <li aria-hidden="true">/</li>
                  <li>
                    <a href={`/kategori/${category.slug}`} className="transition-colors hover:text-ink">
                      {category.shortName}
                    </a>
                  </li>
                </>
              ) : null}
              <li aria-hidden="true">/</li>
              <li className="text-ink">{product.name}</li>
            </ol>
          </nav>
        </Container>
      </section>

      <section className="py-8 lg:py-14">
        <Container className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <ProductGallery product={product} />
          </div>

          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              {badges.map((badge) => (
                <Badge key={badge.label} tone={badge.tone}>
                  {badge.label}
                </Badge>
              ))}
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-concrete">
                {product.sku}
              </span>
            </div>

            <h1 className="mt-4 font-display text-[clamp(2.4rem,5vw,4.4rem)] uppercase leading-[0.9] tracking-display">
              {product.name}
            </h1>

            <p className="mt-2 text-sm text-concrete">
              {category?.name ?? "MONOLIT"} / {product.colors[0]}
            </p>

            <div className="mt-6">
              <Price value={product.price} compareAt={product.compareAtPrice} size="lg" />
            </div>

            <p className="mt-6 max-w-xl text-sm leading-relaxed text-charcoal/75">
              {product.description}
            </p>

            <div className="mt-8">
              <VariantPicker product={product} />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <SizeGuideDialog productName={product.name} />
              <ProductWhatsAppCTA product={product} size="" qty={1} />
            </div>

            <div className="mt-8 border-t border-line pt-6">
              <ul className="space-y-2.5 text-sm leading-relaxed text-charcoal/75">
                <li className="flex gap-2">
                  <Check size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>Bahan {product.material.toLowerCase().replace(/^cotton /i, "")} dengan potongan yang menjaga bentuk.</span>
                </li>
                <li className="flex gap-2">
                  <Check size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>Produksi terbatas per drop. Tidak ada produksi ulang untuk item ini.</span>
                </li>
                <li className="flex gap-2">
                  <Check size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>Pengiriman ke seluruh Indonesia, ongkir dikonfirmasi via WhatsApp.</span>
                </li>
              </ul>
            </div>

            <div className="mt-8">
              <ProductAccordion product={product} />
            </div>
          </div>
        </Container>
      </section>

      <RelatedProducts product={product} />
    </>
  );
}
