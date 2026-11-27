import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatalogView } from "@/components/catalog/CatalogView";
import { categories, getCategory } from "@/data/categories";
import { parseCatalogSearchParams, type CatalogSearchParams } from "@/lib/catalog-params";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);

  if (!category) {
    return { title: "Kategori tidak ditemukan" };
  }

  return {
    title: category.name,
    description: `${category.description} Lihat semua produk ${category.name} dari DROP 01 MONOLIT.`,
    alternates: { canonical: `/kategori/${category.slug}` },
    openGraph: {
      title: `${category.name} — MONOLIT`,
      description: category.description,
      images: [category.image],
    },
  };
}

export default async function KategoriPage({
  params,
  searchParams,
}: {
  params: Promise<Params>;
  searchParams: Promise<CatalogSearchParams>;
}) {
  const { slug } = await params;
  const category = getCategory(slug);

  if (!category) {
    notFound();
  }

  const query = await searchParams;
  const { filters, sort } = parseCatalogSearchParams(query);

  return (
    <CatalogView
      initialFilters={{ ...filters, category: category.slug }}
      initialSort={sort}
      lockedCategory={category.slug}
      category={category}
    />
  );
}
