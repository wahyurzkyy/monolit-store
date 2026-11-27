import { describe, expect, it } from "vitest";
import { products } from "@/data/products";
import { filterProducts, searchProducts, sortProducts } from "./catalog";

describe("searchProducts", () => {
  it("mencari berdasarkan nama", () => {
    expect(searchProducts(products, "chaos").map((product) => product.sku)).toEqual(["OS-01"]);
  });

  it("mencari berdasarkan SKU", () => {
    expect(searchProducts(products, "hd-01").map((product) => product.sku)).toEqual(["HD-01"]);
  });

  it("mencari berdasarkan warna", () => {
    expect(searchProducts(products, "hitam")).toHaveLength(5);
  });

  it("mencari berdasarkan kategori", () => {
    expect(searchProducts(products, "hoodie")).toHaveLength(3);
  });

  it("mengembalikan semua produk untuk query kosong", () => {
    expect(searchProducts(products, "   ")).toHaveLength(15);
  });

  it("tidak menemukan apa pun untuk query asing", () => {
    expect(searchProducts(products, "zzzz")).toEqual([]);
  });
});

describe("filterProducts", () => {
  it("memfilter kategori dan ketersediaan", () => {
    const result = filterProducts(products, { category: "topi", inStock: true });
    expect(result.map((product) => product.sku)).toEqual(["CP-01", "CP-02"]);
  });

  it("memfilter rentang harga inklusif", () => {
    const result = filterProducts(products, { minPrice: 100000, maxPrice: 150000 });
    expect(result.length).toBeGreaterThan(0);
    for (const product of result) {
      expect(product.price).toBeGreaterThanOrEqual(100000);
      expect(product.price).toBeLessThanOrEqual(150000);
    }
  });

  it("memfilter ukuran", () => {
    const result = filterProducts(products, { sizes: ["XL"] });
    expect(result).toHaveLength(9);
    expect(result.every((product) => product.sizes.includes("XL"))).toBe(true);
  });

  it("memfilter warna", () => {
    const result = filterProducts(products, { colors: ["Hitam"] });
    expect(result.map((product) => product.sku)).toEqual(["OS-01", "HD-01", "BX-03", "CP-01", "TB-01"]);
  });

  it("menggabungkan pencarian dan filter", () => {
    const result = filterProducts(products, { q: "tee", category: "boxy" });
    expect(result.map((product) => product.sku)).toEqual(["BX-01", "BX-02", "BX-03"]);
  });

  it("mengembalikan semua produk tanpa filter", () => {
    expect(filterProducts(products, {})).toHaveLength(15);
  });
});

describe("sortProducts", () => {
  it("mempertahankan urutan drop untuk terbaru", () => {
    expect(sortProducts(products, "terbaru")[0].sku).toBe("OS-01");
  });

  it("mengurutkan harga terendah", () => {
    const result = sortProducts(products, "harga-asc");
    expect(result[0].price).toBe(69000);
    expect(result.at(-1)?.price).toBe(299000);
  });

  it("mengurutkan harga tertinggi", () => {
    const result = sortProducts(products, "harga-desc");
    expect(result[0].price).toBe(299000);
    expect(result.at(-1)?.price).toBe(69000);
  });

  it("mengurutkan nama A-Z", () => {
    const result = sortProducts(products, "nama");
    expect(result[0].name).toBe("Believe Hoodie");
  });
});
