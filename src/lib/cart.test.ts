import { describe, expect, it } from "vitest";
import { products } from "@/data/products";
import type { CartLine } from "@/types/cart";
import {
  addLine,
  cartCount,
  cartSubtotal,
  lineKey,
  removeLine,
  sanitizeCart,
  updateQty,
} from "./cart";

const line = (overrides: Partial<CartLine> = {}): CartLine => ({
  productId: "OS-01",
  size: "M",
  color: "Hitam",
  qty: 1,
  ...overrides,
});

describe("cart", () => {
  it("menambahkan line baru", () => {
    const result = addLine([], line({ qty: 2 }), 5);
    expect(result).toHaveLength(1);
    expect(result[0].qty).toBe(2);
  });

  it("menambah qty pada line yang sama", () => {
    const result = addLine([line({ qty: 2 })], line({ qty: 2 }), 5);
    expect(result).toHaveLength(1);
    expect(result[0].qty).toBe(4);
  });

  it("membatasi qty ke stok", () => {
    const result = addLine([line({ qty: 4 })], line({ qty: 5 }), 5);
    expect(result[0].qty).toBe(5);
  });

  it("membatasi total qty semua ukuran ke stok produk", () => {
    const existing = [line({ size: "M", qty: 3 })];
    const result = addLine(existing, line({ size: "L", qty: 5 }), 5);
    const total = result.reduce((sum, item) => sum + item.qty, 0);
    expect(total).toBe(5);
    expect(result.find((item) => item.size === "L")?.qty).toBe(2);
  });

  it("tidak menambahkan produk yang stoknya habis", () => {
    expect(addLine([], line(), 0)).toEqual([]);
  });

  it("menghapus line saat qty diubah menjadi nol", () => {
    const result = updateQty([line({ qty: 2 })], lineKey(line()), 0, 5);
    expect(result).toEqual([]);
  });

  it("membatasi update qty ke sisa stok", () => {
    const lines = [line({ size: "M", qty: 2 }), line({ size: "L", qty: 1 })];
    const result = updateQty(lines, lineKey(line({ size: "M" })), 99, 5);
    expect(result.find((item) => item.size === "M")?.qty).toBe(4);
  });

  it("menghapus line", () => {
    const result = removeLine([line()], lineKey(line()));
    expect(result).toEqual([]);
  });

  it("menghitung jumlah item dan subtotal dari data produk", () => {
    const lines = [line({ qty: 2 }), line({ productId: "HD-01", size: "L", qty: 1 })];
    expect(cartCount(lines)).toBe(3);
    expect(cartSubtotal(lines, products)).toBe(149000 * 2 + 279000);
  });

  it("mengabaikan produk tak dikenal saat menghitung subtotal", () => {
    expect(cartSubtotal([line({ productId: "TIDAK-ADA" })], products)).toBe(0);
  });

  it("membersihkan data localStorage yang rusak", () => {
    expect(sanitizeCart(null, products)).toEqual([]);
    expect(sanitizeCart("bukan array", products)).toEqual([]);
    expect(sanitizeCart([{ productId: "TIDAK-ADA", size: "M", color: "Hitam", qty: 1 }], products)).toEqual([]);
    expect(sanitizeCart([line({ qty: -2 })], products)).toEqual([]);
    expect(sanitizeCart([line({ size: "XXL" })], products)).toEqual([]);
    expect(sanitizeCart([line({ color: "Pink" })], products)).toEqual([]);
  });

  it("menggabungkan duplikat dan membatasi qty saat sanitize", () => {
    const result = sanitizeCart([line({ qty: 10 }), line({ qty: 10 })], products);
    expect(result).toHaveLength(1);
    expect(result[0].qty).toBe(18);
  });
});
