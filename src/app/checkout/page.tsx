import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Lengkapi data pengiriman dan kirim ringkasan pesanan MONOLIT melalui WhatsApp.",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <section className="py-10 lg:py-16">
      <Container>
        <SectionHeading
          index="01"
          eyebrow="Checkout"
          title="Selesaikan pesanan."
          description="Isi data pengiriman. Pesanan akan diteruskan ke WhatsApp untuk konfirmasi ketersediaan, ongkir, dan pembayaran."
        />
        <div className="mt-8">
          <CheckoutForm />
        </div>
      </Container>
    </section>
  );
}
