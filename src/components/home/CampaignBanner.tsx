import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function CampaignBanner() {
  return (
    <section className="grain relative overflow-hidden bg-ink text-bone">
      <Container className="grid lg:grid-cols-12">
        <div className="flex flex-col justify-center border-b border-bone/15 py-14 lg:col-span-7 lg:border-b-0 lg:border-r lg:border-bone/15 lg:py-24 lg:pr-12">
          <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-lime">
            Campaign / 01
          </p>
          <h2 className="mt-6 font-display text-[clamp(3.6rem,9vw,8rem)] uppercase leading-[0.8] tracking-display">
            Own
            <br />
            your
            <br />
            space.
          </h2>
          <p className="mt-7 max-w-md text-sm leading-relaxed text-concrete sm:text-base">
            Temukan gaya yang mencerminkan karakter dan cara kamu melihat dunia. Tidak perlu izin
            untuk mengambil ruang.
          </p>
          <Button href="/produk" variant="lime" size="lg" className="mt-8 self-start">
            Jelajahi koleksi
          </Button>
        </div>

        <div className="relative min-h-[420px] lg:col-span-5 lg:min-h-[600px]">
          <Image
            src="/images/products/hoodie/hd-01-shadow-black.webp"
            alt="Hoodie MONOLIT Shadow warna hitam, tampak depan"
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover"
          />
          <div className="absolute bottom-4 left-4 bg-lime px-3 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-ink">
            HD-01 / Shadow Hoodie
          </div>
        </div>
      </Container>
    </section>
  );
}
