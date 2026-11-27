import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { faqGroups } from "@/data/faq";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Pertanyaan yang sering diajukan tentang produk, ukuran, pengiriman, dan pengembalian MONOLIT.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <section className="py-10 lg:py-16">
      <Container>
        <SectionHeading
          index="01"
          eyebrow="FAQ"
          title="Pertanyaan umum."
          description="Jawaban singkat untuk hal yang paling sering ditanyakan sebelum memesan."
        />

        <div className="mt-10 space-y-10">
          {faqGroups.map((group) => (
            <div key={group.title}>
              <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-concrete">
                {group.title}
              </h2>
              <div className="mt-4">
                <Accordion
                  items={group.items.map((item) => ({
                    title: item.question,
                    content: <p>{item.answer}</p>,
                  }))}
                />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
