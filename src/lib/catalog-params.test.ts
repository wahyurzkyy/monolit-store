import { describe, expect, it } from "vitest";
import { parseCatalogSearchParams } from "./catalog-params";

describe("parseCatalogSearchParams", () => {
  it("mengembalikan filter kosong dan sort terbaru untuk parameter kosong", () => {
    expect(parseCatalogSearchParams({})).toEqual({
      filters: {
        q: undefined,
        category: undefined,
        minPrice: undefined,
        maxPrice: undefined,
        sizes: [],
        colors: [],
        inStock: false,
      },
      sort: "terbaru",
    });
  });

  it("membaca pencarian dan memangkas spasi", () => {
    expect(parseCatalogSearchParams({ q: "  chaos  " }).filters.q).toBe("chaos");
  });

  it("menerima kategori valid dan menolak kategori asing", () => {
    expect(parseCatalogSearchParams({ kategori: "hoodie" }).filters.category).toBe("hoodie");
    expect(parseCatalogSearchParams({ kategori: "sepatu" }).filters.category).toBeUndefined();
  });

  it("membaca rentang harga yang valid", () => {
    const { filters } = parseCatalogSearchParams({ min: "100000", max: "200000" });
    expect(filters.minPrice).toBe(100000);
    expect(filters.maxPrice).toBe(200000);
  });

  it("mengabaikan rentang harga terbalik dan nilai negatif", () => {
    const reversed = parseCatalogSearchParams({ min: "200000", max: "100000" }).filters;
    expect(reversed.minPrice).toBeUndefined();
    expect(reversed.maxPrice).toBeUndefined();
    expect(parseCatalogSearchParams({ min: "-5" }).filters.minPrice).toBeUndefined();
    expect(parseCatalogSearchParams({ max: "abc" }).filters.maxPrice).toBeUndefined();
  });

  it("membaca daftar ukuran dan warna dari koma", () => {
    const { filters } = parseCatalogSearchParams({ ukuran: "M, L", warna: "Hitam,Olive" });
    expect(filters.sizes).toEqual(["M", "L"]);
    expect(filters.colors).toEqual(["Hitam", "Olive"]);
  });

  it("membaca filter stok hanya untuk nilai 1", () => {
    expect(parseCatalogSearchParams({ stok: "1" }).filters.inStock).toBe(true);
    expect(parseCatalogSearchParams({ stok: "0" }).filters.inStock).toBe(false);
  });

  it("menerima sort valid dan jatuh ke terbaru untuk nilai asing", () => {
    expect(parseCatalogSearchParams({ sort: "harga-asc" }).sort).toBe("harga-asc");
    expect(parseCatalogSearchParams({ sort: "termurah" }).sort).toBe("terbaru");
  });

  it("mengambil nilai pertama saat parameter berbentuk array", () => {
    const parsed = parseCatalogSearchParams({ kategori: ["tote", "hoodie"], q: ["vibe"] });
    expect(parsed.filters.category).toBe("tote");
    expect(parsed.filters.q).toBe("vibe");
  });
});
