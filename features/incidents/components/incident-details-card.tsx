import { Info } from "lucide-react";

import type { IncidentDetail } from "@/features/incidents/types/incident";

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-border/50 py-2 last:border-b-0">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="font-mono text-sm text-foreground">{value}</span>
    </div>
  );
}

export function IncidentDetailsCard({
  incident,
}: {
  incident: IncidentDetail;
}) {
  return (
    <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
      <h4 className="mb-4 flex items-center gap-2 font-semibold text-foreground">
        <Info className="size-5" />
        Details
      </h4>
      <div>
        <Row label="Service" value={incident.serviceName} />
        <Row label="Source" value={incident.source} />
        <Row label="Severity" value={incident.severity} />
        <Row label="Status" value={incident.status} />
        <Row label="Created" value={incident.createdAt} />
        <Row label="Acknowledged" value={incident.acknowledgedAt ?? "—"} />
        <Row
          label="Investigation started"
          value={incident.investigatingAt ?? "—"}
        />
        <Row label="Resolved" value={incident.resolvedAt ?? "—"} />
      </div>
    </div>
  );
}
