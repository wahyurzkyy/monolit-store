import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function EmptyState({
  title,
  description,
  action,
  icon,
  className,
}: {
  title: string;
  description: string;
  action?: ReactNode;
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center border border-dashed border-line bg-paper/50 px-6 py-16 text-center",
        className,
      )}
    >
      {icon ? <div className="mb-5 text-concrete">{icon}</div> : null}
      <h3 className="font-display text-2xl uppercase leading-none tracking-display">{title}</h3>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-charcoal/70">{description}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
