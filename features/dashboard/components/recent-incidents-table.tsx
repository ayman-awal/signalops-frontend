"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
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
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Incident</TableHead>
            <TableHead>Service</TableHead>
            <TableHead>Severity</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Source</TableHead>
            <TableHead>Created</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {incidents.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="py-10 text-center">
                <p className="font-semibold text-foreground">
                  No recent incidents
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Incidents will appear here after verified webhook alerts
                  are received.
                </p>
              </TableCell>
            </TableRow>
          ) : (
            incidents.map((incident) => (
              <TableRow
                key={incident.id}
                onClick={() => router.push(`/incidents/${incident.id}`)}
                className={cn(
                  "cursor-pointer hover:bg-accent",
                  incident.status === "RESOLVED" && "opacity-75"
                )}
              >
                <TableCell>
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
                  <div className="text-xs text-muted-foreground">
                    {formatDisplayId(incident.id)}
                  </div>
                </TableCell>
                <TableCell className="font-mono text-xs text-muted-foreground">
                  {incident.serviceName}
                </TableCell>
                <TableCell>
                  <Badge
                    className={cn(
                      "border-none",
                      severityStyles[incident.severity]
                    )}
                  >
                    {incident.severity}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge
                    className={cn(
                      "border-none",
                      statusStyles[incident.status]
                    )}
                  >
                    {incident.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {incident.source}
                </TableCell>
                <TableCell className="whitespace-nowrap text-muted-foreground">
                  {formatRelativeTime(incident.createdAt)}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
