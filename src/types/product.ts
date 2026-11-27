export const CATEGORY_SLUGS = ["oversized", "hoodie", "boxy", "topi", "tote"] as const;

export type CategorySlug = (typeof CATEGORY_SLUGS)[number];

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  description: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  colors: string[];
  sizes: string[];
  stock: number;
  sku: string;
  isNew?: boolean;
  isFeatured?: boolean;
  material: string;
  care: string;
};

export type Category = {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  image: string;
};

export type SizeGuideRow = {
  size: string;
  chest: number;
  length: number;
  shoulder: number;
};
