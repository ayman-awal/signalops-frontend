import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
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
    <Card className="gap-4 [--card-spacing:--spacing(5)]">
      <CardHeader>
        <CardDescription className="text-xs font-medium">
          {label}
        </CardDescription>
        <CardAction>
          <span className="flex size-8 items-center justify-center rounded-lg border border-border bg-muted/50">
            <Icon className="size-4 text-muted-foreground" aria-hidden="true" />
          </span>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div
          className={cn(
            "text-[30px] font-semibold leading-none tracking-tight text-foreground tabular-nums",
            valueClassName,
          )}
        >
          {value}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
