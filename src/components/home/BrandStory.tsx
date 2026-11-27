import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function BrandStory() {
  return (
    <section className="border-y border-line bg-paper py-16 lg:py-24">
      <Container className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden border border-line bg-[#d8d5ce]">
            <Image
              src="/images/products/oversized/os-03-eternal-charcoal.webp"
              alt="Kaos oversized MONOLIT Eternal warna abu gelap, tampak depan"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
            <span className="absolute left-4 top-4 bg-bone px-3 py-2 font-mono text-[9px] uppercase tracking-[0.18em]">
              OS-03 / Eternal
            </span>
          </div>
        </div>

        <div className="flex flex-col justify-between lg:col-span-7 lg:pl-6">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-concrete">
              04 — Brand
            </p>
            <blockquote className="mt-6 font-display text-[clamp(2.2rem,4.8vw,4.4rem)] uppercase leading-[0.95] tracking-display">
              “Kami percaya gaya bukan tentang mengikuti tren. Gaya adalah cara kamu menyampaikan
              siapa dirimu, bahkan tanpa satu kata pun.”
            </blockquote>
          </div>

          <div className="mt-10 max-w-lg">
            <p className="text-sm leading-relaxed text-charcoal/75">
              MONOLIT dibuat untuk mereka yang menolak jadi latar belakang. Kami memakai bahan
              berat, potongan yang tegas, dan grafis yang tidak berteriak. Setiap item diproduksi
              terbatas agar tetap punya ruang untuk menjadi milikmu.
            </p>
            <Button href="/tentang" variant="outline" className="mt-6">
              Kenali brand kami
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
