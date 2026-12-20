import { formatDisplayName } from "@/lib/auth/format-user";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RefreshCw, Check } from "lucide-react";

import { cn } from "@/lib/utils";
import type {
  IncidentDetail,
  IncidentStatus,
  TimelineEventType,
} from "@/features/incidents/types/incident";

const stages: { key: IncidentStatus; label: string }[] = [
  { key: "TRIGGERED", label: "Triggered" },
  { key: "ACKNOWLEDGED", label: "Acknowledged" },
  { key: "INVESTIGATING", label: "Investigating" },
  { key: "RESOLVED", label: "Resolved" },
];

const EVENT_TYPE_BY_STAGE: Partial<Record<IncidentStatus, TimelineEventType>> =
  {
    ACKNOWLEDGED: "ACKNOWLEDGED",
    INVESTIGATING: "INVESTIGATION_STARTED",
    RESOLVED: "RESOLVED",
  };

function getStageSubtitle(
  stageKey: IncidentStatus,
  incident: IncidentDetail,
): string {
  if (stageKey === "TRIGGERED") {
    return `System · ${incident.createdAt}`;
  }

  const eventType = EVENT_TYPE_BY_STAGE[stageKey];
  const event = incident.timelineEvents.find((item) => item.type === eventType);

  if (event?.actorName) {
    return `${formatDisplayName(event.actorName)} · ${event.timestamp}`;
  }

  const fallbackTimestamp =
    stageKey === "ACKNOWLEDGED"
      ? incident.acknowledgedAt
      : stageKey === "INVESTIGATING"
        ? incident.investigatingAt
        : incident.resolvedAt;

  return fallbackTimestamp ?? "";
}

export function IncidentLifecycle({ incident }: { incident: IncidentDetail }) {
  const { status } = incident;
  const currentIndex = stages.findIndex((stage) => stage.key === status);
  const isFullyResolved = status === "RESOLVED";

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2 className="flex items-center gap-2 ">
            <RefreshCw className="size-4 text-muted-foreground" />
            Lifecycle
          </h2>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative flex flex-col">
          <div className="absolute bottom-3 left-[11px] top-3 z-0 w-[2px] bg-border" />

          {stages.map((stage, index) => {
            const isComplete = isFullyResolved || index < currentIndex;
            const isCurrent = !isFullyResolved && index === currentIndex;
            const hasOccurred = isFullyResolved || index <= currentIndex;

            return (
              <div
                key={stage.key}
                className="relative z-10 flex items-start gap-3 py-2"
              >
                {isComplete ? (
                  <div className="flex size-6 flex-shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="size-[14px]" />
                  </div>
                ) : isCurrent ? (
                  <div className="flex size-6 flex-shrink-0 items-center justify-center rounded-full border-2 border-primary bg-card">
                    <div className="size-2 rounded-full bg-primary" />
                  </div>
                ) : (
                  <div className="size-6 flex-shrink-0 rounded-full border border-border bg-background" />
                )}
                <div className="flex flex-col gap-0.5 pt-0.5">
                  <p
                    className={cn(
                      "text-sm",
                      isComplete && "font-medium text-foreground",
                      isCurrent && "font-bold text-primary",
                      !isComplete && !isCurrent && "text-muted-foreground",
                    )}
                  >
                    {stage.label}
                  </p>
                  <span className="text-xs text-muted-foreground">
                    {hasOccurred
                      ? getStageSubtitle(stage.key, incident)
                      : "Pending"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
