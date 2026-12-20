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
    <Card className="gap-3">
      <CardHeader>
        <CardDescription className="font-medium">{label}</CardDescription>
        <CardAction>
          <Icon className="size-4 text-muted-foreground" aria-hidden="true" />
        </CardAction>
      </CardHeader>
      <CardContent>
        <div
          className={cn(
            "text-[28px] font-semibold leading-none tracking-tight text-foreground tabular-nums",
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
