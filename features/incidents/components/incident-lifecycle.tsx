import { RefreshCw, Check } from "lucide-react";

import { cn } from "@/lib/utils";
import type { IncidentStatus } from "@/features/incidents/types/incident";

const stages: { key: IncidentStatus; label: string }[] = [
  { key: "TRIGGERED", label: "Triggered" },
  { key: "ACKNOWLEDGED", label: "Acknowledged" },
  { key: "INVESTIGATING", label: "Investigating" },
  { key: "RESOLVED", label: "Resolved" },
];

export function IncidentLifecycle({ status }: { status: IncidentStatus }) {
  const currentIndex = stages.findIndex((stage) => stage.key === status);
  const isFullyResolved = status === "RESOLVED";

  return (
    <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
      <h4 className="mb-4 flex items-center gap-2 font-semibold text-foreground">
        <RefreshCw className="size-5" />
        Lifecycle
      </h4>

      <div className="relative flex flex-col">
        <div className="absolute bottom-3 left-[11px] top-3 z-0 w-[2px] bg-border" />

        {stages.map((stage, index) => {
          const isComplete = isFullyResolved || index < currentIndex;
          const isCurrent = !isFullyResolved && index === currentIndex;

          return (
            <div key={stage.key} className="relative z-10 flex items-start gap-3 py-2">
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
              <p
                className={cn(
                  "pt-0.5 text-sm",
                  isComplete && "font-medium text-foreground",
                  isCurrent && "font-bold text-primary",
                  !isComplete && !isCurrent && "text-muted-foreground"
                )}
              >
                {stage.label}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
