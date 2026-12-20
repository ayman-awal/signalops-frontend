"use client";

import { formatEnumLabel } from "@/lib/format";

import { Card } from "@/components/ui/card";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { MoreVertical } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { TablePagination } from "@/components/ui/table-pagination";
import { usePersistedPageSize } from "@/lib/hooks/use-persisted-page-size";
import { cn } from "@/lib/utils";
import {
  IncidentsToolbar,
  type IncidentsSortOrder,
} from "@/features/incidents/components/incidents-toolbar";
import type {
  Incident,
  IncidentStatus,
  Severity,
} from "@/features/incidents/types/incident";

const DEFAULT_PAGE_SIZE = 5;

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
  const [sort, setSort] = useState<IncidentsSortOrder>("NEWEST");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = usePersistedPageSize(
    "signalops_incidents_page_size",
    DEFAULT_PAGE_SIZE,
  );

  const withPageReset =
    <T,>(setter: (value: T) => void) =>
    (value: T) => {
      setter(value);
      setPage(1);
    };

  const services = useMemo(
    () => Array.from(new Set(incidents.map((i) => i.serviceName))).sort(),
    [incidents],
  );
  const sources = useMemo(
    () => Array.from(new Set(incidents.map((i) => i.source))).sort(),
    [incidents],
  );

  const filteredIncidents = useMemo(() => {
    const query = search.trim().toLowerCase();

    return incidents
      .filter((incident) => {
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
      })
      .sort((a, b) => {
        const diff =
          new Date(a.createdAtIso).getTime() -
          new Date(b.createdAtIso).getTime();
        return sort === "NEWEST" ? -diff : diff;
      });
  }, [incidents, search, status, severity, service, source, sort]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredIncidents.length / pageSize),
  );
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * pageSize;
  const pageIncidents = filteredIncidents.slice(
    startIndex,
    startIndex + pageSize,
  );

  return (
    <Card className="gap-0 py-0">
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
        sort={sort}
        onSortChange={withPageReset(setSort)}
        services={services}
        sources={sources}
      />

      <Table className="bg-card">
        <TableHeader>
          <TableRow>
            <TableHead>Incident</TableHead>
            <TableHead>Service</TableHead>
            <TableHead>Severity</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Source</TableHead>
            <TableHead>Created</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {pageIncidents.map((incident) => (
            <IncidentRow key={incident.id} incident={incident} />
          ))}
          {pageIncidents.length === 0 && (
            <TableRow>
              <TableCell
                colSpan={7}
                className="py-8 text-center text-sm text-muted-foreground"
              >
                No incidents match your filters.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      <TablePagination
        page={currentPage}
        totalPages={totalPages}
        pageSize={pageSize}
        onPageChange={setPage}
        onPageSizeChange={(size) => {
          setPageSize(size);
          setPage(1);
        }}
        totalItems={filteredIncidents.length}
        itemLabel="incidents"
      />
    </Card>
  );
}

function IncidentRow({ incident }: { incident: Incident }) {
  const router = useRouter();

  return (
    <TableRow
      onClick={() => router.push(`/incidents/${incident.id}`)}
      className="group cursor-pointer hover:bg-accent"
    >
      <TableCell>
        <Link
          href={`/incidents/${incident.id}`}
          className="font-semibold text-foreground hover:text-primary hover:underline"
        >
          {incident.title}
        </Link>
        <div className="font-mono text-xs text-muted-foreground">
          {incident.displayId}
        </div>
      </TableCell>
      <TableCell className="text-foreground">{incident.serviceName}</TableCell>
      <TableCell>
        <Badge className={cn("border-none", severityStyles[incident.severity])}>
          {formatEnumLabel(incident.severity)}
        </Badge>
      </TableCell>
      <TableCell>
        <Badge className={cn("border-none", statusStyles[incident.status])}>
          {formatEnumLabel(incident.status)}
        </Badge>
      </TableCell>
      <TableCell className="text-muted-foreground">{incident.source}</TableCell>
      <TableCell className="text-muted-foreground">
        {incident.createdAt}
      </TableCell>
      <TableCell className="text-right">
        <div onClick={(event) => event.stopPropagation()}>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button variant="ghost" size="icon-sm" />}
              className="text-muted-foreground"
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
      </TableCell>
    </TableRow>
  );
}
