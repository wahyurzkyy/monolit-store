import type { CategorySlug, Product } from "@/types/product";

const tops = ["S", "M", "L", "XL"];
const oneSize = ["All Size"];

const teeMaterial =
  "Cotton combed heavyweight 100% katun, pre-shrunk, tanpa campuran polyester.";
const teeCare =
  "Cuci air dingin, balikkan sebelum dicuci, jangan pakai pemutih, setrika suhu rendah.";
const hoodieMaterial =
  "Cotton fleece heavyweight 100% katun, brushed interior, rib double-layer di manset dan pinggang.";
const hoodieCare =
  "Cuci air dingin, jangan direndam lama, jangan pakai pemutih, keringkan di tempat teduh.";
const capMaterial =
  "Cotton twill six-panel, bordir rapi, strap belakang yang dapat diatur.";
const capCare = "Bersihkan dengan kain lembap, jangan direndam, keringkan di tempat teduh.";
const toteMaterial =
  "Canvas heavyweight 100% katun, jahitan ganda pada tali dan sisi, muatan harian yang kuat.";
const toteCare = "Cuci tangan air dingin, jangan pakai pemutih, keringkan di tempat teduh.";

export const products: Product[] = [
  {
    id: "OS-01",
    slug: "chaos-oversized-tee",
    name: "Chaos Oversized Tee",
    category: "oversized",
    description:
      "Kaos oversized dengan grafis CHAOS yang tajam dan siluet drop shoulder. Potongan lebar di badan dan lengan, dijahit double-needle agar bentuknya tetap tegas setelah dicuci.",
    price: 149000,
    compareAtPrice: 179000,
    images: ["/images/products/oversized/os-01-chaos-black.webp"],
    colors: ["Hitam"],
    sizes: tops,
    stock: 18,
    sku: "OS-01",
    isNew: true,
    isFeatured: true,
    material: teeMaterial,
    care: teeCare,
  },
  {
    id: "OS-02",
    slug: "paradox-oversized-tee",
    name: "Paradox Oversized Tee",
    category: "oversized",
    description:
      "Paradox memakai kontras hitam dan bone sebagai bahasa utamanya. Warna bone yang tenang membuat grafisnya terbaca tanpa berteriak, dengan potongan oversized yang jatuh lurus.",
    price: 139000,
    images: ["/images/products/oversized/os-02-paradox-bone.webp"],
    colors: ["Bone"],
    sizes: tops,
    stock: 14,
    sku: "OS-02",
    isNew: true,
    material: teeMaterial,
    care: teeCare,
  },
  {
    id: "OS-03",
    slug: "eternal-oversized-tee",
    name: "Eternal Oversized Tee",
    category: "oversized",
    description:
      "Eternal memakai abu gelap dengan grafis tunggal di bagian depan. Potongan oversized, jahitan rapat, dan bahan tebal untuk pemakaian harian yang intens.",
    price: 159000,
    images: ["/images/products/oversized/os-03-eternal-charcoal.webp"],
    colors: ["Abu Gelap"],
    sizes: tops,
    stock: 9,
    sku: "OS-03",
    isNew: true,
    material: teeMaterial,
    care: teeCare,
  },
  {
    id: "HD-01",
    slug: "shadow-hoodie",
    name: "Shadow Hoodie",
    category: "hoodie",
    description:
      "Hoodie heavyweight dengan kangaroo pocket dan tali serut datar. Warna hitam pekat membuat siluetnya terbaca sebagai satu bentuk utuh, dari hood sampai manset.",
    price: 279000,
    images: ["/images/products/hoodie/hd-01-shadow-black.webp"],
    colors: ["Hitam"],
    sizes: tops,
    stock: 12,
    sku: "HD-01",
    isFeatured: true,
    material: hoodieMaterial,
    care: hoodieCare,
  },
  {
    id: "HD-02",
    slug: "believe-hoodie",
    name: "Believe Hoodie",
    category: "hoodie",
    description:
      "Believe Hoodie hadir dalam warna krem dengan bordir kecil di dada. Potongan longgar, bahan fleece tebal, dan kerah hood yang menjaga bentuk di kepala.",
    price: 299000,
    compareAtPrice: 349000,
    images: ["/images/products/hoodie/hd-02-believe-cream.webp"],
    colors: ["Krem"],
    sizes: tops,
    stock: 7,
    sku: "HD-02",
    isNew: true,
    material: hoodieMaterial,
    care: hoodieCare,
  },
  {
    id: "HD-03",
    slug: "dreamer-hoodie",
    name: "Dreamer Hoodie",
    category: "hoodie",
    description:
      "Dreamer memakai navy gelap yang menyerap cahaya dengan tenang. Dibuat untuk lapisan luar sehari-hari, dengan saku depan dan manset rib yang rapat.",
    price: 289000,
    images: ["/images/products/hoodie/hd-03-dreamer-navy.webp"],
    colors: ["Navy"],
    sizes: tops,
    stock: 10,
    sku: "HD-03",
    material: hoodieMaterial,
    care: hoodieCare,
  },
  {
    id: "BX-01",
    slug: "offline-boxy-tee",
    name: "Offline Boxy Tee",
    category: "boxy",
    description:
      "Offline Boxy Tee memakai olive kusam dan potongan yang lebih pendek di badan. Lurus di sisi, lebar di dada, dan pas untuk layering di atas kemeja atau hoodie.",
    price: 129000,
    images: ["/images/products/boxy/bx-01-offline-olive.webp"],
    colors: ["Olive"],
    sizes: tops,
    stock: 16,
    sku: "BX-01",
    isNew: true,
    material: teeMaterial,
    care: teeCare,
  },
  {
    id: "BX-02",
    slug: "reality-boxy-tee",
    name: "Reality Boxy Tee",
    category: "boxy",
    description:
      "Reality memakai beige netral dengan grafis kecil di tengah dada. Potongan boxy yang tegas membuatnya mudah dipadukan dengan denim lebar atau kargo.",
    price: 119000,
    images: ["/images/products/boxy/bx-02-reality-beige.webp"],
    colors: ["Beige"],
    sizes: tops,
    stock: 20,
    sku: "BX-02",
    material: teeMaterial,
    care: teeCare,
  },
  {
    id: "BX-03",
    slug: "void-boxy-tee",
    name: "Void Boxy Tee",
    category: "boxy",
    description:
      "Void adalah kotak hitam di atas tubuh. Potongan pendek, bahu lebar, dan grafis monokrom yang tidak banyak bicara. Dibuat dari bahan tebal yang menjaga bentuk.",
    price: 139000,
    images: ["/images/products/boxy/bx-03-void-black.webp"],
    colors: ["Hitam"],
    sizes: tops,
    stock: 11,
    sku: "BX-03",
    material: teeMaterial,
    care: teeCare,
  },
  {
    id: "CP-01",
    slug: "no-future-cap",
    name: "No Future Cap",
    category: "topi",
    description:
      "Topi six-panel hitam dengan bordir NO FUTURE di bagian depan. Mahkota terstruktur, lubang ventilasi di setiap panel, dan strap belakang yang dapat diatur.",
    price: 99000,
    images: ["/images/products/cap/cp-01-no-future-black.webp"],
    colors: ["Hitam"],
    sizes: oneSize,
    stock: 22,
    sku: "CP-01",
    isFeatured: true,
    material: capMaterial,
    care: capCare,
  },
  {
    id: "CP-02",
    slug: "thrive-cap",
    name: "Thrive Cap",
    category: "topi",
    description:
      "Thrive Cap memakai khaki dengan bordir kecil di depan. Warna netralnya cocok untuk melengkapi outfit monokrom tanpa kehilangan karakter.",
    price: 109000,
    images: ["/images/products/cap/cp-02-thrive-khaki.webp"],
    colors: ["Khaki"],
    sizes: oneSize,
    stock: 15,
    sku: "CP-02",
    material: capMaterial,
    care: capCare,
  },
  {
    id: "CP-03",
    slug: "hustle-cap",
    name: "Hustle Cap",
    category: "topi",
    description:
      "Hustle Cap navy dengan bordir depan yang tegas. Bentuk six-panel klasik, strap adjustable, dan bahan twill yang ringan dipakai sepanjang hari.",
    price: 89000,
    images: ["/images/products/cap/cp-03-hustle-navy.webp"],
    colors: ["Navy"],
    sizes: oneSize,
    stock: 0,
    sku: "CP-03",
    material: capMaterial,
    care: capCare,
  },
  {
    id: "TB-01",
    slug: "carry-the-vibe-tote",
    name: "Carry The Vibe Tote",
    category: "tote",
    description:
      "Tote canvas hitam dengan cetakan CARRY THE VIBE di bagian depan. Tali diperkuat jahitan ganda, cukup lebar untuk laptop 14 inci dan kebutuhan harian.",
    price: 79000,
    images: ["/images/products/tote/tb-01-carry-vibe-black.webp"],
    colors: ["Hitam"],
    sizes: oneSize,
    stock: 25,
    sku: "TB-01",
    isNew: true,
    material: toteMaterial,
    care: toteCare,
  },
  {
    id: "TB-02",
    slug: "daily-essentials-tote",
    name: "Daily Essentials Tote",
    category: "tote",
    description:
      "Tote natural tanpa banyak hiasan, dibuat untuk dipakai setiap hari. Bahan canvas tebal, mulut lebar, dan jahitan yang tidak mudah lepas.",
    price: 69000,
    images: ["/images/products/tote/tb-02-daily-natural.webp"],
    colors: ["Natural"],
    sizes: oneSize,
    stock: 30,
    sku: "TB-02",
    material: toteMaterial,
    care: toteCare,
  },
  {
    id: "TB-03",
    slug: "rebirth-tote",
    name: "Rebirth Tote",
    category: "tote",
    description:
      "Rebirth Tote olive dengan grafis minimal dan warna yang mudah kotor tapi mudah dipadukan. Ukuran pas untuk belanja, buku, dan barang bawaan harian.",
    price: 89000,
    compareAtPrice: 109000,
    images: ["/images/products/tote/tb-03-rebirth-olive.webp"],
    colors: ["Olive"],
    sizes: oneSize,
    stock: 13,
    sku: "TB-03",
    isFeatured: true,
    material: toteMaterial,
    care: toteCare,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function getProductsByCategory(category: CategorySlug): Product[] {
  return products.filter((product) => product.category === category);
}
