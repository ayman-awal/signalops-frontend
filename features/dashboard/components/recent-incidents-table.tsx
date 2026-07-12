"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { formatRelativeTime } from "@/features/dashboard/lib/format";
import type {
  DashboardRecentIncident,
  IncidentSeverity,
  IncidentStatus,
} from "@/features/dashboard/types/dashboard";

const severityStyles: Record<IncidentSeverity, string> = {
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

function formatDisplayId(id: number): string {
  return `INC-${String(id).padStart(4, "0")}`;
}

export function RecentIncidentsTable({
  incidents,
}: {
  incidents: DashboardRecentIncident[];
}) {
  const router = useRouter();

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
            {incidents.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center">
                  <p className="font-semibold text-foreground">
                    No recent incidents
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Incidents will appear here after verified webhook alerts
                    are received.
                  </p>
                </td>
              </tr>
            ) : (
              incidents.map((incident) => (
                <tr
                  key={incident.id}
                  onClick={() => router.push(`/incidents/${incident.id}`)}
                  className={cn(
                    "cursor-pointer transition-colors hover:bg-accent",
                    incident.status === "RESOLVED" && "opacity-75"
                  )}
                >
                  <td className="px-4 py-3">
                    <Link
                      href={`/incidents/${incident.id}`}
                      onClick={(event) => event.stopPropagation()}
                      className={cn(
                        "font-semibold hover:underline",
                        incident.status === "RESOLVED"
                          ? "text-foreground"
                          : "text-primary"
                      )}
                    >
                      {incident.title}
                    </Link>
                    <div className="text-[11px] text-muted-foreground">
                      {formatDisplayId(incident.id)}
                    </div>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                    {incident.serviceName}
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
                    {formatRelativeTime(incident.createdAt)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
