import type { CartLine } from "@/types/cart";
import type { Product } from "@/types/product";

export function lineKey(line: Pick<CartLine, "productId" | "size" | "color">): string {
  return `${line.productId}::${line.size}::${line.color}`;
}

function otherQty(lines: CartLine[], productId: string, key: string): number {
  return lines
    .filter((line) => line.productId === productId && lineKey(line) !== key)
    .reduce((total, line) => total + line.qty, 0);
}

export function addLine(lines: CartLine[], next: CartLine, stock: number): CartLine[] {
  const qty = Math.floor(next.qty);
  if (!Number.isFinite(qty) || qty <= 0 || stock <= 0) return lines;

  const key = lineKey(next);
  const existing = lines.find((line) => lineKey(line) === key);
  const maxForLine = Math.max(0, stock - otherQty(lines, next.productId, key));
  const nextQty = Math.min((existing?.qty ?? 0) + qty, maxForLine);

  if (nextQty <= 0) return lines;
  if (existing) {
    return lines.map((line) => (lineKey(line) === key ? { ...line, qty: nextQty } : line));
  }
  return [...lines, { ...next, qty: nextQty }];
}

export function updateQty(lines: CartLine[], key: string, qty: number, stock: number): CartLine[] {
  const target = lines.find((line) => lineKey(line) === key);
  if (!target || !Number.isFinite(qty)) return lines;
  if (qty <= 0) return removeLine(lines, key);

  const maxForLine = Math.max(0, stock - otherQty(lines, target.productId, key));
  const nextQty = Math.min(Math.floor(qty), maxForLine);
  if (nextQty <= 0) return removeLine(lines, key);

  return lines.map((line) => (lineKey(line) === key ? { ...line, qty: nextQty } : line));
}

export function removeLine(lines: CartLine[], key: string): CartLine[] {
  return lines.filter((line) => lineKey(line) !== key);
}

export function cartCount(lines: CartLine[]): number {
  return lines.reduce((total, line) => total + line.qty, 0);
}

export function cartSubtotal(lines: CartLine[], products: Product[]): number {
  return lines.reduce((total, line) => {
    const product = products.find((item) => item.id === line.productId);
    return product ? total + product.price * line.qty : total;
  }, 0);
}

export function sanitizeCart(raw: unknown, products: Product[]): CartLine[] {
  if (!Array.isArray(raw)) return [];

  let result: CartLine[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const candidate = item as Record<string, unknown>;
    const { productId, size, color, qty } = candidate;

    if (typeof productId !== "string" || typeof size !== "string" || typeof color !== "string") {
      continue;
    }
    if (typeof qty !== "number" || !Number.isFinite(qty) || qty <= 0) continue;

    const product = products.find((entry) => entry.id === productId);
    if (!product || product.stock <= 0) continue;
    if (!product.sizes.includes(size) || !product.colors.includes(color)) continue;

    result = addLine(result, { productId, size, color, qty: Math.floor(qty) }, product.stock);
  }

  return result;
}
