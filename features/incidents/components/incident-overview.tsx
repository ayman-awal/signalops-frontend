import { Server, Cloud } from "lucide-react";

import type { IncidentDetail, Severity } from "@/features/incidents/types/incident";

const severityTextStyles: Record<Severity, string> = {
  CRITICAL: "text-destructive",
  HIGH: "text-orange-700",
  MEDIUM: "text-amber-700",
  LOW: "text-muted-foreground",
};

export function IncidentOverview({ incident }: { incident: IncidentDetail }) {
  return (
    <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
      <h3 className="mb-4 font-semibold text-foreground">Overview</h3>

      <div className="mb-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <h4 className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Description
          </h4>
          <p className="text-foreground">{incident.description}</p>
        </div>
        <div>
          <h4 className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Service
          </h4>
          <div className="inline-flex items-center gap-2 rounded border border-border bg-muted px-2.5 py-1">
            <Server className="size-4 text-primary" />
            <span className="font-mono text-sm text-foreground">
              {incident.serviceName}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 border-t border-border pt-4 md:grid-cols-4">
        <div>
          <h4 className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Source
          </h4>
          <p className="flex items-center gap-1 text-foreground">
            <Cloud className="size-4 text-muted-foreground" />
            {incident.source}
          </p>
        </div>
        <div>
          <h4 className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Severity
          </h4>
          <p className={`font-medium ${severityTextStyles[incident.severity]}`}>
            {incident.severity}
          </p>
        </div>
        <div>
          <h4 className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Status
          </h4>
          <p className="text-foreground">{incident.status}</p>
        </div>
        <div>
          <h4 className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Created
          </h4>
          <p className="text-foreground">{incident.createdAt}</p>
        </div>
      </div>
    </div>
  );
}
