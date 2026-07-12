import { TriangleAlert, Siren, CheckCircle2 } from "lucide-react";

import type { Incident } from "@/features/incidents/types/incident";

export function IncidentsSummary({ incidents }: { incidents: Incident[] }) {
  const active = incidents.filter(
    (incident) => incident.status !== "RESOLVED"
  ).length;
  const critical = incidents.filter(
    (incident) =>
      incident.severity === "CRITICAL" && incident.status !== "RESOLVED"
  ).length;
  const resolved = incidents.filter(
    (incident) => incident.status === "RESOLVED"
  ).length;

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <div className="rounded-lg border border-border bg-card p-5">
        <div className="mb-2 flex items-start justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Active
          </span>
          <TriangleAlert className="size-5 text-primary" />
        </div>
        <div className="text-[32px] font-semibold leading-tight text-foreground">
          {active}
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card p-5">
        <div className="mb-2 flex items-start justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Critical
          </span>
          <Siren className="size-5 text-destructive" />
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-[32px] font-semibold leading-tight text-destructive">
            {critical}
          </span>
          <span className="text-sm text-muted-foreground">
            Require immediate action
          </span>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card p-5">
        <div className="mb-2 flex items-start justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Resolved
          </span>
          <CheckCircle2 className="size-5 text-emerald-600" />
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-[32px] font-semibold leading-tight text-foreground">
            {resolved}
          </span>
          <span className="text-sm text-muted-foreground">Last 7 days</span>
        </div>
      </div>
    </div>
  );
}
