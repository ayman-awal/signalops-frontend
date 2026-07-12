"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, Check, Search, CheckCircle2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type {
  IncidentStatus,
  Severity,
} from "@/features/incidents/types/incident";

const severityStyles: Record<Severity, string> = {
  CRITICAL: "bg-destructive/10 text-destructive",
  HIGH: "bg-orange-100 text-orange-700",
  MEDIUM: "bg-amber-100 text-amber-700",
  LOW: "bg-muted text-muted-foreground",
};

const statusStyles: Record<IncidentStatus, string> = {
  TRIGGERED: "bg-destructive/10 text-destructive",
  ACKNOWLEDGED: "bg-primary/10 text-primary",
  INVESTIGATING: "bg-amber-100 text-amber-700",
  RESOLVED: "bg-emerald-100 text-emerald-700",
};

const lifecycleActions = {
  ACKNOWLEDGE: { label: "Acknowledge", icon: Check },
  START_INVESTIGATION: { label: "Start investigation", icon: Search },
  RESOLVE: { label: "Resolve", icon: CheckCircle2 },
} as const;

type ActionKey = keyof typeof lifecycleActions;

const actionsByStatus: Record<IncidentStatus, ActionKey[]> = {
  TRIGGERED: ["ACKNOWLEDGE", "START_INVESTIGATION"],
  ACKNOWLEDGED: ["START_INVESTIGATION", "RESOLVE"],
  INVESTIGATING: ["RESOLVE"],
  RESOLVED: [],
};

interface IncidentHeaderProps {
  id: string;
  displayId: string;
  title: string;
  severity: Severity;
  status: IncidentStatus;
}

export function IncidentHeader({
  id,
  displayId,
  title,
  severity,
  status,
}: IncidentHeaderProps) {
  const router = useRouter();
  const actions = actionsByStatus[status];

  return (
    <div>
      <button
        type="button"
        onClick={() => router.back()}
        className="mb-4 inline-flex cursor-pointer items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
      >
        <ArrowLeft className="size-4" />
        Back
      </button>

      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-3">
            <h1 className="text-[32px] font-semibold leading-tight text-foreground">
              {title}
            </h1>
            <span className="rounded border border-border bg-muted px-2 py-1 font-mono text-xs text-muted-foreground">
              {displayId}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Badge className={cn("border-none", severityStyles[severity])}>
              {severity}
            </Badge>
            <Badge className={cn("border-none", statusStyles[status])}>
              {status}
            </Badge>
          </div>
        </div>

        {actions.length > 0 && (
          <div className="flex items-center gap-2">
            {actions.map((key, index) => {
              const action = lifecycleActions[key];
              return (
                <Button
                  key={key}
                  type="button"
                  variant={index === 0 ? "default" : "outline"}
                  onClick={() => console.log(`${action.label} incident`, id)}
                  className="gap-2"
                >
                  <action.icon className="size-[18px]" />
                  {action.label}
                </Button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
