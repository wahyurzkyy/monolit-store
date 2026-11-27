import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { categories, getCategory } from "./categories";
import { getProductBySlug, getProductsByCategory, products } from "./products";

const publicPath = (image: string) =>
  path.join(process.cwd(), "public", image.replace(/^\//, "").replaceAll("/", path.sep));

describe("data produk", () => {
  it("berisi 15 produk dengan id dan slug unik", () => {
    expect(products).toHaveLength(15);
    expect(new Set(products.map((product) => product.id)).size).toBe(15);
    expect(new Set(products.map((product) => product.slug)).size).toBe(15);
    expect(new Set(products.map((product) => product.sku)).size).toBe(15);
  });

  it("setiap produk punya kategori valid dan gambar yang benar-benar ada", () => {
    for (const product of products) {
      expect(getCategory(product.category), `Kategori tidak dikenal: ${product.category}`).toBeDefined();
      expect(product.images).toHaveLength(1);
      const file = publicPath(product.images[0]);
      expect(fs.existsSync(file), `Gambar hilang untuk ${product.sku}: ${product.images[0]}`).toBe(true);
    }
  });

  it("setiap produk punya warna, ukuran, harga, dan stok yang masuk akal", () => {
    for (const product of products) {
      expect(product.colors.length).toBeGreaterThan(0);
      expect(product.sizes.length).toBeGreaterThan(0);
      expect(product.price).toBeGreaterThan(0);
      expect(product.stock).toBeGreaterThanOrEqual(0);
      expect(product.description.length).toBeGreaterThan(40);
      expect(product.material.length).toBeGreaterThan(10);
      expect(product.care.length).toBeGreaterThan(10);
    }
  });

  it("memetakan gambar sesuai kategori dan SKU", () => {
    const folderByCategory = {
      oversized: "oversized",
      hoodie: "hoodie",
      boxy: "boxy",
      topi: "cap",
      tote: "tote",
    } as const;

    for (const product of products) {
      const prefix = product.sku.split("-")[0].toLowerCase();
      expect(product.images[0]).toContain(`/images/products/${folderByCategory[product.category]}/`);
      expect(product.images[0]).toContain(prefix);
    }
  });

  it("menyediakan helper pencarian produk dan kategori", () => {
    expect(getProductBySlug("chaos-oversized-tee")?.sku).toBe("OS-01");
    expect(getProductBySlug("tidak-ada")).toBeUndefined();
    expect(getProductsByCategory("hoodie")).toHaveLength(3);
    expect(categories).toHaveLength(5);
    expect(getCategory("topi")?.name).toBe("Topi");
  });

  it("hanya menandai diskon jika harga coret lebih tinggi", () => {
    for (const product of products) {
      if (product.compareAtPrice !== undefined) {
        expect(product.compareAtPrice).toBeGreaterThan(product.price);
      }
    }
  });
});
