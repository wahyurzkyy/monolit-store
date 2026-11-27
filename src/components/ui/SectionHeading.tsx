import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  action,
  invert = false,
  className,
}: {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  action?: ReactNode;
  invert?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("border-t pt-5", invert ? "border-bone/20" : "border-line", className)}>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <p
          className={cn(
            "font-mono text-[10px] uppercase tracking-[0.28em]",
            invert ? "text-concrete" : "text-concrete",
          )}
        >
          {index ? `${index} — ` : ""}
          {eyebrow}
        </p>
        {action}
      </div>
      <h2
        className={cn(
          "mt-5 font-display text-[clamp(2.5rem,6vw,5rem)] uppercase leading-[0.9] tracking-display",
          invert ? "text-bone" : "text-ink",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 max-w-xl text-sm leading-relaxed",
            invert ? "text-concrete" : "text-charcoal/70",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
