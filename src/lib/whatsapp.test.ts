import { describe, expect, it } from "vitest";
import { getProductBySlug, products } from "@/data/products";
import type { CartLine } from "@/types/cart";
import type { CheckoutInput } from "./checkout";
import { buildOrderMessage, buildProductMessage, normalizePhone, waUrl } from "./whatsapp";

const customer: CheckoutInput = {
  name: "Budi Santoso",
  whatsapp: "081234567890",
  address: "Jl. Contoh No. 12",
  city: "Bandung",
  district: "Coblong",
  postalCode: "40132",
  note: "Tolong bubble wrap.",
};

const lines: CartLine[] = [
  { productId: "OS-01", size: "L", color: "Hitam", qty: 2 },
  { productId: "CP-01", size: "All Size", color: "Hitam", qty: 1 },
];

describe("normalizePhone", () => {
  it("menormalkan nomor lokal ke format 62", () => {
    expect(normalizePhone("0812-3456-7890")).toBe("6281234567890");
  });

  it("menormalkan nomor dengan plus dan spasi", () => {
    expect(normalizePhone("+62 812 3456 7890")).toBe("6281234567890");
  });

  it("mempertahankan nomor yang sudah 62", () => {
    expect(normalizePhone("6281234567890")).toBe("6281234567890");
  });

  it("mengembalikan string kosong untuk input kosong", () => {
    expect(normalizePhone("")).toBe("");
  });
});

describe("waUrl", () => {
  it("mengembalikan null bila nomor kosong", () => {
    expect(waUrl("", "Halo")).toBeNull();
  });

  it("membuat URL wa.me dengan pesan terenkode", () => {
    expect(waUrl("0812-3456-7890", "Halo MONOLIT")).toBe(
      "https://wa.me/6281234567890?text=Halo%20MONOLIT",
    );
  });
});

describe("buildOrderMessage", () => {
  it("memuat semua line, harga, subtotal, dan data pengiriman", () => {
    const message = buildOrderMessage({ lines, products, customer });

    expect(message).toContain("Produk: Chaos Oversized Tee");
    expect(message).toContain("SKU: OS-01");
    expect(message).toContain("Ukuran: L");
    expect(message).toContain("Jumlah: 2");
    expect(message).toContain("Harga: Rp149.000");
    expect(message).toContain("Produk: No Future Cap");
    expect(message).toContain("Subtotal: Rp397.000");
    expect(message).toContain("Nama: Budi Santoso");
    expect(message).toContain("No. WhatsApp: 081234567890");
    expect(message).toContain("Alamat: Jl. Contoh No. 12");
    expect(message).toContain("Kota: Bandung");
    expect(message).toContain("Kecamatan: Coblong");
    expect(message).toContain("Kode Pos: 40132");
    expect(message).toContain("Catatan: Tolong bubble wrap.");
    expect(message).toContain("Ongkir: Dikonfirmasi via WhatsApp");
  });

  it("mengabaikan produk yang sudah tidak ada", () => {
    const message = buildOrderMessage({
      lines: [{ productId: "TIDAK-ADA", size: "M", color: "Hitam", qty: 1 }],
      products,
      customer,
    });
    expect(message).not.toContain("TIDAK-ADA");
  });
});

describe("buildProductMessage", () => {
  it("memuat detail produk dan jumlah", () => {
    const product = getProductBySlug("shadow-hoodie");
    if (!product) throw new Error("Produk tidak ditemukan");
    const message = buildProductMessage(product, "L", 2);
    expect(message).toContain("Produk: Shadow Hoodie");
    expect(message).toContain("SKU: HD-01");
    expect(message).toContain("Warna: Hitam");
    expect(message).toContain("Ukuran: L");
    expect(message).toContain("Jumlah: 2");
    expect(message).toContain("Harga: Rp279.000");
  });
});
