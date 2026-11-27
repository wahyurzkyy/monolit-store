import type { CategorySlug, SizeGuideRow } from "@/types/product";

export const sizeGuideRows: SizeGuideRow[] = [
  { size: "S", chest: 54, length: 68, shoulder: 52 },
  { size: "M", chest: 57, length: 71, shoulder: 54 },
  { size: "L", chest: 60, length: 74, shoulder: 56 },
  { size: "XL", chest: 63, length: 77, shoulder: 58 },
];

export const oneSizeCategories: CategorySlug[] = ["topi", "tote"];

export const sizeGuideNotes = [
  "Ukur lebar dada dari ketiak ke ketiak, panjang dari bahu ke ujung bawah, dan bahu dari ujung ke ujung.",
  "Oversized memberi ruang lebih di badan dan lengan. Boxy fit lebih pendek dan lurus di badan.",
  "Toleransi produksi ±1–2 cm karena proses pemotongan dan penjahitan.",
  "Jika berada di antara dua ukuran, pilih ukuran lebih besar untuk siluet yang lebih longgar.",
];
