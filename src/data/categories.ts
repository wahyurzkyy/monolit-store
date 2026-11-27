import type { Category } from "@/types/product";

export const categories: Category[] = [
  {
    slug: "oversized",
    name: "Kaos Oversized",
    shortName: "Oversized",
    description: "Siluet lebar, drop shoulder, dan bahan tebal. Kategori utama MONOLIT.",
    image: "/images/products/oversized/os-01-chaos-black.webp",
  },
  {
    slug: "hoodie",
    name: "Hoodie",
    shortName: "Hoodie",
    description: "Fleece heavyweight dengan ruang gerak dan bentuk yang tidak jatuh.",
    image: "/images/products/hoodie/hd-01-shadow-black.webp",
  },
  {
    slug: "boxy",
    name: "Boxy Fit",
    shortName: "Boxy",
    description: "Potongan pendek dan lurus untuk siluet kotak yang tegas.",
    image: "/images/products/boxy/bx-01-offline-olive.webp",
  },
  {
    slug: "topi",
    name: "Topi",
    shortName: "Topi",
    description: "Six-panel cotton twill dengan bordir minimal dan strap yang bisa diatur.",
    image: "/images/products/cap/cp-01-no-future-black.webp",
  },
  {
    slug: "tote",
    name: "Tote Bag",
    shortName: "Tote",
    description: "Canvas heavyweight untuk membawa kebutuhan harian tanpa kompromi.",
    image: "/images/products/tote/tb-01-carry-vibe-black.webp",
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}
