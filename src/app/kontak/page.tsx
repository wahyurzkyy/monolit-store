import type { Metadata } from "next";
import { AtSign, Clock, Mail, MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { isConfigured, site } from "@/data/site";
import { buildContactMessage, waUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Kontak",
  description: "Hubungi MONOLIT untuk pertanyaan produk, pemesanan, dan pengiriman.",
  alternates: { canonical: "/kontak" },
};

const cards = [
  {
    key: "whatsapp",
    label: "WhatsApp",
    icon: MessageCircle,
    value: site.whatsapp,
    configured: isConfigured(site.whatsapp),
    href: waUrl(site.whatsapp, buildContactMessage()),
    description: "Untuk pertanyaan produk, pemesanan, dan konfirmasi ongkir.",
  },
  {
    key: "email",
    label: "Email",
    icon: Mail,
    value: site.email,
    configured: isConfigured(site.email),
    href: isConfigured(site.email) ? `mailto:${site.email}` : null,
    description: "Untuk keperluan formal dan kerja sama.",
  },
  {
    key: "instagram",
    label: "Instagram",
    icon: AtSign,
    value: site.instagram ? `@${site.instagram.replace(/^@/, "")}` : "",
    configured: isConfigured(site.instagram),
    href: isConfigured(site.instagram)
      ? `https://instagram.com/${site.instagram.replace(/^@/, "")}`
      : null,
    description: "Untuk melihat update drop dan visual brand.",
  },
  {
    key: "address",
    label: "Alamat",
    icon: MapPin,
    value: site.address,
    configured: isConfigured(site.address),
    href: null,
    description: "Lokasi studio dan pengiriman (jika berbeda).",
  },
  {
    key: "hours",
    label: "Jam operasional",
    icon: Clock,
    value: site.hours,
    configured: isConfigured(site.hours),
    href: null,
    description: "Waktu kami merespons pesan.",
  },
];

export default function KontakPage() {
  const waHref = waUrl(site.whatsapp, buildContactMessage());

  return (
    <section className="py-10 lg:py-16">
      <Container>
        <SectionHeading
          index="01"
          eyebrow="Kontak"
          title="Hubungi kami."
          description="Semua kontak resmi MONOLIT tercantum di bawah. Nilai yang belum diatur akan ditampilkan sebagai belum dikonfigurasi."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.key}
                className="flex flex-col border border-line bg-paper p-5"
              >
                <div className="flex items-center gap-3">
                  <Icon size={16} aria-hidden="true" className="text-concrete" />
                  <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-concrete">
                    {card.label}
                  </p>
                </div>
                <p className="mt-4 text-sm font-medium">
                  {card.configured ? card.value : "Belum dikonfigurasi"}
                </p>
                <p className="mt-2 flex-1 text-[11px] leading-relaxed text-charcoal/70">
                  {card.description}
                </p>
                {!card.configured ? (
                  <p className="mt-3 text-[11px] leading-relaxed text-concrete">
                    Isi nilai ini di <code className="font-mono text-ink">src/data/site.ts</code>.
                  </p>
                ) : null}
                {card.href ? (
                  <a
                    href={card.href}
                    target={card.key === "instagram" || card.key === "whatsapp" ? "_blank" : undefined}
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink underline underline-offset-4"
                  >
                    Buka {card.label}
                  </a>
                ) : null}
              </div>
            );
          })}
        </div>

        <div className="mt-12 border-t border-line pt-10">
          <h2 className="font-display text-2xl uppercase tracking-display">
            Cara mengatur kontak
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-charcoal/75">
            Buka file <code className="font-mono text-ink">src/data/site.ts</code>, isi field
            <code className="font-mono text-ink"> whatsapp</code> (format 62xxxxxxxxxx),
            <code className="font-mono text-ink"> email</code>,
            <code className="font-mono text-ink"> instagram</code>,
            <code className="font-mono text-ink"> address</code>, dan
            <code className="font-mono text-ink"> hours</code>. Simpan dan deploy ulang. Semua
            komponen akan otomatis memakai nilai tersebut.
          </p>
          {waHref ? (
            <div className="mt-6">
              <Button href={waHref} target="_blank" rel="noreferrer" size="lg">
                Hubungi via WhatsApp
              </Button>
            </div>
          ) : (
            <p className="mt-6 text-sm text-concrete">
              WhatsApp belum dikonfigurasi, jadi CTA WhatsApp dinonaktifkan.
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
