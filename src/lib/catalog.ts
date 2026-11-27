import { categories } from "@/data/categories";
import type { CategorySlug, Product } from "@/types/product";

export type SortKey = "terbaru" | "harga-asc" | "harga-desc" | "nama";

export type CatalogFilters = {
  q?: string;
  category?: CategorySlug;
  minPrice?: number;
  maxPrice?: number;
  sizes?: string[];
  colors?: string[];
  inStock?: boolean;
};

const categoryLabels = new Map(
  categories.map((category) => [category.slug, category.name.toLowerCase()]),
);

export function searchProducts(products: Product[], query: string): Product[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return products;

  return products.filter((product) => {
    const haystack = [
      product.name,
      product.sku,
      product.category,
      categoryLabels.get(product.category) ?? "",
      ...product.colors,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(needle);
  });
}

export function filterProducts(products: Product[], filters: CatalogFilters): Product[] {
  const searched = filters.q ? searchProducts(products, filters.q) : products;

  return searched.filter((product) => {
    if (filters.category && product.category !== filters.category) return false;
    if (filters.minPrice !== undefined && product.price < filters.minPrice) return false;
    if (filters.maxPrice !== undefined && product.price > filters.maxPrice) return false;
    if (filters.sizes?.length && !filters.sizes.some((size) => product.sizes.includes(size))) {
      return false;
    }
    if (filters.colors?.length && !filters.colors.some((color) => product.colors.includes(color))) {
      return false;
    }
    if (filters.inStock && product.stock <= 0) return false;
    return true;
  });
}

export function sortProducts(products: Product[], sort: SortKey): Product[] {
  const sorted = [...products];

  switch (sort) {
    case "harga-asc":
      return sorted.sort((a, b) => a.price - b.price || a.name.localeCompare(b.name, "id"));
    case "harga-desc":
      return sorted.sort((a, b) => b.price - a.price || a.name.localeCompare(b.name, "id"));
    case "nama":
      return sorted.sort((a, b) => a.name.localeCompare(b.name, "id"));
    case "terbaru":
    default:
      return sorted;
  }
}

export const sortLabels: Record<SortKey, string> = {
  terbaru: "Terbaru",
  "harga-asc": "Harga terendah",
  "harga-desc": "Harga tertinggi",
  nama: "Nama A–Z",
};
