import type { Metadata } from "next";
import { CartPageClient } from "@/components/cart/CartPageClient";

export const metadata: Metadata = {
  title: "Keranjang",
  description: "Periksa kembali item di keranjangmu sebelum checkout.",
  robots: { index: false, follow: false },
};

export default function CartPage() {
  return <CartPageClient />;
}
