import type { Metadata } from "next";
import { CatalogView } from "@/components/catalog/CatalogView";
import { parseCatalogSearchParams, type CatalogSearchParams } from "@/lib/catalog-params";

export const metadata: Metadata = {
  title: "Katalog Produk",
  description:
    "15 item DROP 01 MONOLIT: kaos oversized, hoodie, boxy fit, topi, dan tote bag. Cari, filter, dan urutkan sesuai kebutuhanmu.",
  alternates: { canonical: "/produk" },
  openGraph: {
    title: "Katalog Produk — MONOLIT",
    description:
      "15 item DROP 01 MONOLIT: kaos oversized, hoodie, boxy fit, topi, dan tote bag.",
    images: ["/images/products/oversized/os-01-chaos-black.webp"],
  },
};

export default async function ProdukPage({
  searchParams,
}: {
  searchParams: Promise<CatalogSearchParams>;
}) {
  const params = await searchParams;
  const { filters, sort } = parseCatalogSearchParams(params);

  return <CatalogView initialFilters={filters} initialSort={sort} />;
}
