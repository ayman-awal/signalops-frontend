import { TriangleAlert, Siren, CheckCircle2 } from "lucide-react";

import { MetricCard } from "@/components/metric-card";
import type { Incident } from "@/features/incidents/types/incident";

export function IncidentsSummary({ incidents }: { incidents: Incident[] }) {
  const active = incidents.filter(
    (incident) => incident.status !== "RESOLVED",
  ).length;
  const critical = incidents.filter(
    (incident) =>
      incident.severity === "CRITICAL" && incident.status !== "RESOLVED",
  ).length;
  const resolved = incidents.filter(
    (incident) => incident.status === "RESOLVED",
  ).length;

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <MetricCard
        label="Active"
        value={active}
        description="Not yet resolved"
        icon={TriangleAlert}
      />
      <MetricCard
        label="Critical"
        value={critical}
        description="Require immediate action"
        icon={Siren}
        valueClassName="text-destructive"
      />
      <MetricCard
        label="Resolved"
        value={resolved}
        description="Last 7 days"
        icon={CheckCircle2}
      />
    </div>
  );
}
