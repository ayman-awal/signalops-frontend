import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function MetricCard({
  label,
  value,
  description,
  icon: Icon,
  valueClassName,
}: {
  label: string;
  value: ReactNode;
  description: string;
  icon: LucideIcon;
  valueClassName?: string;
}) {
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <div className="mb-1 flex items-start justify-between gap-2">
        <span className="whitespace-nowrap text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {label}
        </span>
        <Icon className="size-[18px] flex-shrink-0 text-muted-foreground opacity-60" />
      </div>
      <div className={cn("text-[32px] font-semibold text-foreground", valueClassName)}>
        {value}
      </div>
      <div className="mt-1 text-xs text-muted-foreground">{description}</div>
    </div>
  );
}
