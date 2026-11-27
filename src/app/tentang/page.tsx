import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Tentang MONOLIT",
  description:
    "MONOLIT adalah brand streetwear independen dengan siluet oversized dan boxy, bahan heavyweight, dan desain minimal yang tegas.",
  alternates: { canonical: "/tentang" },
};

const values = [
  {
    title: "Potongan yang tegas",
    description:
      "Kami memilih siluet oversized dan boxy yang tidak mengikuti aturan bodycon. Bentuknya harus terbaca dari jauh.",
  },
  {
    title: "Bahan yang berat",
    description:
      "Cotton heavyweight dengan jahitan double-needle. Pakaian yang tidak jatuh, tidak melar, dan tidak meminta izin.",
  },
  {
    title: "Grafis yang tidak berteriak",
    description:
      "Satu pesan per item. Tipografi, bukan ornamen. Desain yang bisa dibaca dalam satu detik.",
  },
  {
    title: "Produksi terbatas",
    description:
      "Setiap drop dibuat dalam jumlah terbatas. Tidak ada restock untuk item yang sama. Yang kamu punya, kamu punya.",
  },
];

export default function TentangPage() {
  const visuals = products.filter((product) => product.isFeatured).slice(0, 4);

  return (
    <section className="py-10 lg:py-16">
      <Container>
        <SectionHeading
          index="01"
          eyebrow="Tentang"
          title="Kami bukan latar belakang."
          description="MONOLIT dibuat untuk mereka yang menolak jadi latar belakang. Ini adalah brand, bukan sekadar produk."
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-7">
            <div className="space-y-6 text-sm leading-relaxed text-charcoal/75 sm:text-base">
              <p>
                MONOLIT lahir dari kebutuhan akan pakaian yang tidak meminta izin. Kami bosan
                dengan siluet yang mengikuti tubuh dan grafis yang berteriak. Kami memilih jalan
                lain: bentuk yang tegas, bahan yang berat, dan detail yang tidak berlebihan.
              </p>
              <p>
                Setiap item di DROP 01 diproduksi dalam jumlah terbatas. Kami tidak mengejar
                volume. Kami mengejar ruang — ruang untuk kamu menjadi dirimu sendiri, tanpa
                harus mengikuti aturan yang sudah ada.
              </p>
              <p>
                Kami percaya gaya bukan tentang mengikuti tren. Gaya adalah cara kamu menyampaikan
                siapa dirimu, bahkan tanpa satu kata pun.
              </p>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {values.map((value) => (
                <div key={value.title} className="border-t border-line pt-4">
                  <h3 className="font-display text-xl uppercase tracking-display">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:col-span-5">
            {visuals.map((product) => (
              <div
                key={product.id}
                className="relative aspect-square overflow-hidden border border-line bg-[#d8d5ce]"
              >
                <Image
                  src={product.images[0]}
                  alt={`${product.name} warna ${product.colors[0]}, tampak depan`}
                  fill
                  sizes="(max-width: 1024px) 50vw, 20vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 border-t border-line pt-10">
          <h2 className="font-display text-2xl uppercase tracking-display">Visi & Misi</h2>
          <div className="mt-6 grid gap-8 md:grid-cols-2">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-concrete">
                Visi
              </p>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
                Menjadi brand streetwear independen yang dikenal karena potongan tegas, bahan
                berat, dan konsistensi karakter.
              </p>
            </div>
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-concrete">
                Misi
              </p>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
                Memproduksi item terbatas dengan standar kualitas yang tidak kompromi, dan
                membangun komunitas yang menghargai gaya tanpa izin.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <Button href="/produk" size="lg">
            Lihat koleksi
          </Button>
        </div>
      </Container>
    </section>
  );
}
