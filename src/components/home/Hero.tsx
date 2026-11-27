import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Hero() {
  return (
    <section className="grain relative overflow-hidden border-b border-line bg-bone">
      <Container className="grid lg:grid-cols-12">
        <div className="flex flex-col justify-between border-b border-line py-8 lg:col-span-7 lg:border-b-0 lg:border-r lg:py-14 lg:pr-12">
          <div className="flex items-center justify-between gap-4 font-mono text-[9px] uppercase tracking-[0.24em] text-concrete">
            <span>DROP 01 / 2026</span>
            <span>15 ITEM</span>
          </div>

          <div className="py-12 lg:py-16">
            <p className="inline-flex bg-lime px-3 py-1 font-mono text-[9px] uppercase tracking-[0.22em] text-ink">
              Koleksi pertama
            </p>
            <h1 className="mt-6 font-display text-[clamp(3.6rem,10vw,8.8rem)] uppercase leading-[0.9] tracking-display">
              Bukan
              <br />
              sekadar
              <br />
              <span className="bg-lime px-2 text-ink">pakaian.</span>
            </h1>
            <p className="mt-7 max-w-md text-sm leading-relaxed text-charcoal/75 sm:text-base">
              Ekspresikan karakter tanpa harus mengikuti aturan. Siluet tebal, bahan berat, dan
              desain yang tidak minta izin.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/produk" size="lg">
                Jelajahi koleksi
              </Button>
              <Button href="/produk?sort=terbaru" variant="outline" size="lg">
                Lihat produk terbaru
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-2 font-mono text-[9px] uppercase tracking-[0.2em] text-concrete">
            <span>Heavyweight cotton</span>
            <span>Oversized &amp; boxy</span>
            <span>Made in Indonesia</span>
          </div>
        </div>

        <div className="relative min-h-[420px] lg:col-span-5 lg:min-h-[620px]">
          <Image
            src="/images/products/oversized/os-01-chaos-black.webp"
            alt="Kaos oversized MONOLIT Chaos warna hitam, tampak depan"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover"
          />
          <div className="absolute left-4 top-4 bg-bone px-3 py-2 font-mono text-[9px] uppercase tracking-[0.18em]">
            OS-01 / Chaos
          </div>
          <div className="absolute bottom-4 right-4 bg-ink px-3 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-lime">
            Rp149.000
          </div>
        </div>
      </Container>
    </section>
  );
}
