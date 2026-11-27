import { formatRupiah } from "@/lib/format";
import { cn } from "@/lib/cn";

export function Price({
  value,
  compareAt,
  className,
  size = "md",
}: {
  value: number;
  compareAt?: number;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  return (
    <p className={cn("flex flex-wrap items-baseline gap-x-2 gap-y-1", className)}>
      <span
        className={cn(
          "font-mono tabular-nums tracking-tight",
          size === "sm" && "text-xs",
          size === "md" && "text-sm",
          size === "lg" && "text-lg",
        )}
      >
        {formatRupiah(value)}
      </span>
      {compareAt !== undefined && compareAt > value ? (
        <span className="font-mono text-xs text-concrete line-through tabular-nums">
          {formatRupiah(compareAt)}
        </span>
      ) : null}
    </p>
  );
}
