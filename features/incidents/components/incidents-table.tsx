"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ChevronLeft, ChevronRight, MoreVertical } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { IncidentsToolbar } from "@/features/incidents/components/incidents-toolbar";
import type {
  Incident,
  IncidentStatus,
  Severity,
} from "@/features/incidents/types/incident";

const PAGE_SIZE = 5;

const severityStyles: Record<Severity, string> = {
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

export function IncidentsTable({ incidents }: { incidents: Incident[] }) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<IncidentStatus | "ALL">("ALL");
  const [severity, setSeverity] = useState<Severity | "ALL">("ALL");
  const [service, setService] = useState<string>("ALL");
  const [source, setSource] = useState<string>("ALL");
  const [page, setPage] = useState(1);

  const withPageReset =
    <T,>(setter: (value: T) => void) =>
    (value: T) => {
      setter(value);
      setPage(1);
    };

  const services = useMemo(
    () => Array.from(new Set(incidents.map((i) => i.serviceName))).sort(),
    [incidents]
  );
  const sources = useMemo(
    () => Array.from(new Set(incidents.map((i) => i.source))).sort(),
    [incidents]
  );

  const filteredIncidents = useMemo(() => {
    const query = search.trim().toLowerCase();

    return incidents.filter((incident) => {
      const matchesQuery =
        query.length === 0 ||
        incident.title.toLowerCase().includes(query) ||
        incident.displayId.toLowerCase().includes(query);
      const matchesStatus = status === "ALL" || incident.status === status;
      const matchesSeverity =
        severity === "ALL" || incident.severity === severity;
      const matchesService =
        service === "ALL" || incident.serviceName === service;
      const matchesSource = source === "ALL" || incident.source === source;

      return (
        matchesQuery &&
        matchesStatus &&
        matchesSeverity &&
        matchesService &&
        matchesSource
      );
    });
  }, [incidents, search, status, severity, service, source]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredIncidents.length / PAGE_SIZE)
  );
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const pageIncidents = filteredIncidents.slice(
    startIndex,
    startIndex + PAGE_SIZE
  );

  return (
    <div className="overflow-hidden rounded-lg border border-border shadow-sm">
      <IncidentsToolbar
        search={search}
        onSearchChange={withPageReset(setSearch)}
        status={status}
        onStatusChange={withPageReset(setStatus)}
        severity={severity}
        onSeverityChange={withPageReset(setSeverity)}
        service={service}
        onServiceChange={withPageReset(setService)}
        source={source}
        onSourceChange={withPageReset(setSource)}
        services={services}
        sources={sources}
      />

      <div className="overflow-x-auto bg-card">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Incident
              </th>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Service
              </th>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Severity
              </th>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Status
              </th>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Source
              </th>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Created
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {pageIncidents.map((incident) => (
              <IncidentRow key={incident.id} incident={incident} />
            ))}
            {pageIncidents.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-8 text-center text-sm text-muted-foreground"
                >
                  No incidents match your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between border-t border-border bg-card px-4 py-3">
        <span className="text-sm text-muted-foreground">
          {filteredIncidents.length === 0
            ? "Showing 0 incidents"
            : `Showing ${startIndex + 1} to ${Math.min(
                startIndex + PAGE_SIZE,
                filteredIncidents.length
              )} of ${filteredIncidents.length} incidents`}
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Previous page"
            disabled={currentPage === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="rounded border border-border p-1.5 text-muted-foreground transition-colors hover:bg-accent disabled:opacity-50"
          >
            <ChevronLeft className="size-[18px]" />
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => setPage(num)}
              aria-current={num === currentPage ? "page" : undefined}
              className={cn(
                "h-8 min-w-8 rounded px-2 text-sm font-medium transition-colors",
                num === currentPage
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground hover:bg-accent"
              )}
            >
              {num}
            </button>
          ))}
          <button
            type="button"
            aria-label="Next page"
            disabled={currentPage === totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="rounded border border-border p-1.5 text-muted-foreground transition-colors hover:bg-accent disabled:opacity-50"
          >
            <ChevronRight className="size-[18px]" />
          </button>
        </div>
      </div>
    </div>
  );
}

function IncidentRow({ incident }: { incident: Incident }) {
  const router = useRouter();

  return (
    <tr
      onClick={() => router.push(`/incidents/${incident.id}`)}
      className="group cursor-pointer transition-colors hover:bg-accent"
    >
      <td className="px-4 py-3">
        <Link
          href={`/incidents/${incident.id}`}
          className="font-semibold text-foreground hover:text-primary hover:underline"
        >
          {incident.title}
        </Link>
        <div className="font-mono text-xs text-muted-foreground">
          {incident.displayId}
        </div>
      </td>
      <td className="px-4 py-3 text-foreground">{incident.serviceName}</td>
      <td className="px-4 py-3">
        <Badge className={cn("border-none", severityStyles[incident.severity])}>
          {incident.severity}
        </Badge>
      </td>
      <td className="px-4 py-3">
        <Badge className={cn("border-none", statusStyles[incident.status])}>
          {incident.status}
        </Badge>
      </td>
      <td className="px-4 py-3 text-muted-foreground">{incident.source}</td>
      <td className="px-4 py-3 text-muted-foreground">
        {incident.createdAt}
      </td>
      <td className="px-4 py-3 text-right">
        <div onClick={(event) => event.stopPropagation()}>
          <DropdownMenu>
            <DropdownMenuTrigger
              className="rounded p-1.5 text-muted-foreground opacity-0 transition-colors hover:bg-muted focus:opacity-100 group-hover:opacity-100"
              aria-label={`Actions for ${incident.title}`}
            >
              <MoreVertical className="size-[18px]" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={() => console.log("View incident", incident.id)}
              >
                View incident
              </DropdownMenuItem>
              {incident.status === "TRIGGERED" && (
                <DropdownMenuItem
                  onClick={() => console.log("Acknowledge", incident.id)}
                >
                  Acknowledge
                </DropdownMenuItem>
              )}
              {incident.status === "ACKNOWLEDGED" && (
                <DropdownMenuItem
                  onClick={() =>
                    console.log("Start investigation", incident.id)
                  }
                >
                  Start investigation
                </DropdownMenuItem>
              )}
              {incident.status !== "RESOLVED" && (
                <DropdownMenuItem
                  onClick={() => console.log("Resolve", incident.id)}
                >
                  Resolve
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </td>
    </tr>
  );
}
