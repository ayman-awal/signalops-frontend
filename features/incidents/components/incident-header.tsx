"use client";

import { formatEnumLabel } from "@/lib/format";

import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Check, Search, CheckCircle2, Loader2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  acknowledgeIncident,
  investigateIncident,
  resolveIncident,
} from "@/features/incidents/api/incidents-api";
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
  ACKNOWLEDGE: {
    label: "Acknowledge",
    pendingLabel: "Acknowledging…",
    errorMessage: "Unable to acknowledge incident. Please try again.",
    icon: Check,
  },
  START_INVESTIGATION: {
    label: "Start investigation",
    pendingLabel: "Starting investigation…",
    errorMessage: "Unable to start investigation. Please try again.",
    icon: Search,
  },
  RESOLVE: {
    label: "Resolve",
    pendingLabel: "Resolving…",
    errorMessage: "Unable to resolve incident. Please try again.",
    icon: CheckCircle2,
  },
} as const;

type ActionKey = keyof typeof lifecycleActions;

const actionsByStatus: Record<IncidentStatus, ActionKey[]> = {
  TRIGGERED: ["ACKNOWLEDGE"],
  ACKNOWLEDGED: ["START_INVESTIGATION"],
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
  const queryClient = useQueryClient();
  const actions = actionsByStatus[status];

  const invalidateIncident = () => {
    queryClient.invalidateQueries({ queryKey: ["incident", id] });
    queryClient.invalidateQueries({ queryKey: ["incidents"] });
  };

  const acknowledgeMutation = useMutation({
    mutationFn: () => acknowledgeIncident(id),
    onSuccess: invalidateIncident,
  });

  const investigateMutation = useMutation({
    mutationFn: () => investigateIncident(id),
    onSuccess: invalidateIncident,
  });

  const resolveMutation = useMutation({
    mutationFn: () => resolveIncident(id),
    onSuccess: invalidateIncident,
  });

  const actionMutations: Partial<
    Record<ActionKey, typeof acknowledgeMutation>
  > = {
    ACKNOWLEDGE: acknowledgeMutation,
    START_INVESTIGATION: investigateMutation,
    RESOLVE: resolveMutation,
  };

  const runAction = (key: ActionKey) => {
    // Defensive re-check so a stale render or programmatic call can't fire a
    // transition the current status doesn't allow, independent of which
    // buttons happen to be rendered.
    if (key === "ACKNOWLEDGE" && status !== "TRIGGERED") return;
    if (key === "START_INVESTIGATION" && status !== "ACKNOWLEDGED") return;
    if (key === "RESOLVE" && status !== "INVESTIGATING") return;

    const mutation = actionMutations[key];
    if (mutation) {
      mutation.mutate();
    } else {
      console.log(`${lifecycleActions[key].label} incident`, id);
    }
  };

  return (
    <div>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => router.back()}
        className="mb-4 text-muted-foreground"
      >
        <ArrowLeft className="size-4" />
        Back
      </Button>

      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">
              {title}
            </h1>
            <span className="rounded border border-border bg-muted px-2 py-1 font-mono text-xs text-muted-foreground">
              {displayId}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge className={cn("border-none", severityStyles[severity])}>
              {formatEnumLabel(severity)}
            </Badge>
            <Badge className={cn("border-none", statusStyles[status])}>
              {formatEnumLabel(status)}
            </Badge>
          </div>
        </div>

        {actions.length > 0 && (
          <div className="flex flex-col items-end gap-2">
            <div className="flex flex-wrap items-center gap-2">
              {actions.map((key, index) => {
                const action = lifecycleActions[key];
                const mutation = actionMutations[key];
                const isPending = mutation?.isPending ?? false;

                return (
                  <Button
                    key={key}
                    type="button"
                    variant={index === 0 ? "default" : "outline"}
                    disabled={isPending}
                    onClick={() => runAction(key)}
                    className="gap-2"
                  >
                    {isPending ? (
                      <Loader2 className="size-[18px] animate-spin" />
                    ) : (
                      <action.icon className="size-[18px]" />
                    )}
                    {isPending && "pendingLabel" in action
                      ? action.pendingLabel
                      : action.label}
                  </Button>
                );
              })}
            </div>
            {acknowledgeMutation.isError && (
              <p className="text-sm text-destructive" role="alert">
                {lifecycleActions.ACKNOWLEDGE.errorMessage}
              </p>
            )}
            {investigateMutation.isError && (
              <p className="text-sm text-destructive" role="alert">
                {lifecycleActions.START_INVESTIGATION.errorMessage}
              </p>
            )}
            {resolveMutation.isError && (
              <p className="text-sm text-destructive" role="alert">
                {lifecycleActions.RESOLVE.errorMessage}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
