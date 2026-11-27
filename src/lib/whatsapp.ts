import type { CartLine } from "@/types/cart";
import type { Product } from "@/types/product";
import type { CheckoutInput } from "./checkout";
import { formatRupiah } from "./format";

export function normalizePhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.startsWith("62")) return digits;
  if (digits.startsWith("0")) return `62${digits.slice(1)}`;
  return `62${digits}`;
}

export function waUrl(phone: string, message: string): string | null {
  const normalized = normalizePhone(phone);
  if (normalized.length < 10) return null;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}

function lineBlock(product: Product, line: CartLine): string {
  return [
    `- Produk: ${product.name}`,
    `  SKU: ${product.sku}`,
    `  Warna: ${line.color}`,
    `  Ukuran: ${line.size}`,
    `  Jumlah: ${line.qty}`,
    `  Harga: ${formatRupiah(product.price)}`,
  ].join("\n");
}

export function buildOrderMessage(input: {
  lines: CartLine[];
  products: Product[];
  customer: CheckoutInput;
}): string {
  const resolved = input.lines.flatMap((line) => {
    const product = input.products.find((item) => item.id === line.productId);
    return product ? [{ line, product }] : [];
  });

  const subtotal = resolved.reduce((total, item) => total + item.product.price * item.line.qty, 0);
  const blocks = resolved.map((item) => lineBlock(item.product, item.line)).join("\n\n");
  const { customer } = input;

  return [
    "Halo MONOLIT, saya ingin memesan:",
    "",
    blocks || "(Keranjang kosong)",
    "",
    `Subtotal: ${formatRupiah(subtotal)}`,
    "Ongkir: Dikonfirmasi via WhatsApp",
    "",
    `Nama: ${customer.name}`,
    `No. WhatsApp: ${customer.whatsapp}`,
    `Alamat: ${customer.address}`,
    `Kota: ${customer.city}`,
    `Kecamatan: ${customer.district}`,
    `Kode Pos: ${customer.postalCode}`,
    `Catatan: ${customer.note?.trim() || "-"}`,
    "",
    "Mohon informasi ketersediaan dan proses pemesanan.",
  ].join("\n");
}

export function buildProductMessage(product: Product, size: string, qty: number): string {
  return [
    "Halo MONOLIT, saya ingin menanyakan produk ini:",
    "",
    `- Produk: ${product.name}`,
    `  SKU: ${product.sku}`,
    `  Warna: ${product.colors[0] ?? "-"}`,
    `  Ukuran: ${size}`,
    `  Jumlah: ${qty}`,
    `  Harga: ${formatRupiah(product.price)}`,
    "",
    "Mohon informasi ketersediaan dan proses pemesanan.",
  ].join("\n");
}

export function buildContactMessage(): string {
  return "Halo MONOLIT, saya ingin bertanya tentang produk dan pengiriman.";
}
