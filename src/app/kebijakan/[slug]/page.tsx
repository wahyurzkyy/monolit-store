import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { policies } from "@/data/policies";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return Object.keys(policies)
    .filter((slug) => slug !== "syarat-ketentuan")
    .map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const policy = policies[slug];
  if (!policy) return { title: "Halaman tidak ditemukan" };
  return {
    title: policy.title,
    description: policy.intro,
    alternates: { canonical: `/kebijakan/${policy.slug}` },
  };
}

export default async function KebijakanPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const policy = policies[slug];

  if (!policy) {
    notFound();
  }

  return (
    <section className="py-10 lg:py-16">
      <Container>
        <SectionHeading
          index="01"
          eyebrow="Kebijakan"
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
