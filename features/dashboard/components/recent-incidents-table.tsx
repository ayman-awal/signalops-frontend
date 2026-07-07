import { cn } from "@/lib/utils";

type Severity = "critical" | "high" | "medium" | "low";
type Status = "investigating" | "identified" | "resolved";

interface Incident {
  id: string;
  title: string;
  service: string;
  severity: Severity;
  status: Status;
  source: string;
  createdAgo: string;
}

const incidents: Incident[] = [
  {
    id: "INC-2024-001",
    title: "Payment timeout spike",
    service: "payments-api",
    severity: "critical",
    status: "investigating",
    source: "DataDog",
    createdAgo: "8 min ago",
  },
  {
    id: "INC-2024-002",
    title: "High latency on user search",
    service: "search-service",
    severity: "high",
    status: "identified",
    source: "Sentry",
    createdAgo: "22 min ago",
  },
  {
    id: "INC-2024-003",
    title: "DB connection pool nearing limit",
    service: "postgres-main",
    severity: "high",
    status: "investigating",
    source: "CloudWatch",
    createdAgo: "1 hr ago",
  },
  {
    id: "INC-2024-004",
    title: "Intermittent 502s on CDN",
    service: "edge-router",
    severity: "medium",
    status: "resolved",
    source: "LogDNA",
    createdAgo: "3 hrs ago",
  },
  {
    id: "INC-2024-005",
    title: "Minor pod restarts in EU-west",
    service: "k8s-cluster-eu",
    severity: "low",
    status: "resolved",
    source: "K8s Events",
    createdAgo: "5 hrs ago",
  },
];

const severityStyles: Record<Severity, string> = {
  critical: "bg-destructive/10 text-destructive",
  high: "bg-orange-100 text-orange-700",
  medium: "bg-amber-100 text-amber-700",
  low: "bg-muted text-muted-foreground",
};

const statusStyles: Record<Status, string> = {
  investigating: "bg-amber-100 text-amber-700",
  identified: "bg-primary/10 text-primary",
  resolved: "bg-emerald-100 text-emerald-700",
};

export function RecentIncidentsTable() {
  return (
    <div className="flex flex-col overflow-hidden rounded-lg border border-border bg-card">
      <div className="border-b border-border p-4">
        <h3 className="font-semibold text-foreground">Recent Incidents</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead className="border-b border-border text-[11px] font-semibold uppercase text-muted-foreground">
            <tr>
              <th className="px-4 py-3">Incident</th>
              <th className="px-4 py-3">Service</th>
              <th className="px-4 py-3">Severity</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Source</th>
              <th className="px-4 py-3">Created</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border text-sm">
            {incidents.map((incident) => (
              <tr
                key={incident.id}
                className={cn(
                  "transition-colors hover:bg-accent",
                  incident.status === "resolved" && "opacity-75"
                )}
              >
                <td className="px-4 py-3">
                  <div
                    className={cn(
                      "font-semibold",
                      incident.status === "resolved"
                        ? "text-foreground"
                        : "text-primary"
                    )}
                  >
                    {incident.title}
                  </div>
                  <div className="text-[11px] text-muted-foreground">
                    {incident.id}
                  </div>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                  {incident.service}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={cn(
                      "inline-flex items-center rounded px-2 py-0.5 text-[10px] font-bold uppercase",
                      severityStyles[incident.severity]
                    )}
                  >
                    {incident.severity}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={cn(
                      "inline-flex items-center rounded px-2 py-0.5 text-[10px] font-bold uppercase",
                      statusStyles[incident.status]
                    )}
                  >
                    {incident.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {incident.source}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">
                  {incident.createdAgo}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
