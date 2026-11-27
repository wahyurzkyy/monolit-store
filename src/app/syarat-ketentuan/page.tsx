import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { policies } from "@/data/policies";

export const metadata: Metadata = {
  title: "Syarat & Ketentuan",
  description: "Syarat dan ketentuan penggunaan website dan pemesanan MONOLIT.",
  alternates: { canonical: "/syarat-ketentuan" },
};

export default function SyaratKetentuanPage() {
  const policy = policies["syarat-ketentuan"];

  return (
    <section className="py-10 lg:py-16">
      <Container>
        <SectionHeading
          index="01"
          eyebrow="Syarat & Ketentuan"
          title={policy.title}
          description={policy.intro}
        />

        <p className="mt-6 font-mono text-[9px] uppercase tracking-[0.18em] text-concrete">
          Terakhir diperbarui: {policy.updated}
        </p>

        <div className="mt-10 space-y-8">
          {policy.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-xl uppercase tracking-display">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3 text-sm leading-relaxed text-charcoal/75">
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </Container>
    </section>
  );
}
