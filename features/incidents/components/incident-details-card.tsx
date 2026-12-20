import { formatEnumLabel } from "@/lib/format";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Info } from "lucide-react";

import type { IncidentDetail } from "@/features/incidents/types/incident";

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1 border-b border-border/50 py-2.5 first:pt-0 last:border-b-0 last:pb-0">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="break-words text-right text-xs text-foreground tabular-nums">
        {value}
      </span>
    </div>
  );
}

export function IncidentDetailsCard({
  incident,
}: {
  incident: IncidentDetail;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2 className="flex items-center gap-2 ">
            <Info className="size-4 text-muted-foreground" />
            Details
          </h2>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div>
          <Row label="Service" value={incident.serviceName} />
          <Row label="Source" value={incident.source} />
          <Row label="Severity" value={formatEnumLabel(incident.severity)} />
          <Row label="Status" value={formatEnumLabel(incident.status)} />
          <Row label="Created" value={incident.createdAt} />
          <Row label="Acknowledged" value={incident.acknowledgedAt ?? "—"} />
          <Row
            label="Investigation started"
            value={incident.investigatingAt ?? "—"}
          />
          <Row label="Resolved" value={incident.resolvedAt ?? "—"} />
        </div>
      </CardContent>
    </Card>
  );
}
