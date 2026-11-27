import { cn } from "@/lib/cn";

type Tone = "new" | "sale" | "featured" | "soldout" | "neutral";

const tones: Record<Tone, string> = {
  new: "bg-lime text-ink",
  sale: "bg-ink text-lime",
  featured: "border border-ink bg-bone text-ink",
  soldout: "bg-charcoal text-bone",
  neutral: "border border-line bg-paper text-ink",
};

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-1 font-mono text-[9px] uppercase leading-none tracking-[0.18em]",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
