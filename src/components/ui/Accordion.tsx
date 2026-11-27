import { Plus } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type AccordionItem = {
  title: string;
  content: ReactNode;
};

export function Accordion({
  items,
  className,
  defaultOpen = -1,
}: {
  items: AccordionItem[];
  className?: string;
  defaultOpen?: number;
}) {
  return (
    <div className={cn("border-t border-line", className)}>
      {items.map((item, index) => (
        <details
          key={item.title}
          className="group border-b border-line"
          open={index === defaultOpen}
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left [&::-webkit-details-marker]:hidden">
            <span className="text-sm font-medium leading-snug">{item.title}</span>
            <Plus
              size={18}
              aria-hidden="true"
              className="shrink-0 transition-transform duration-300 group-open:rotate-45"
            />
          </summary>
          <div className="max-w-3xl pb-6 text-sm leading-relaxed text-charcoal/75">
            {item.content}
          </div>
        </details>
      ))}
    </div>
  );
}
