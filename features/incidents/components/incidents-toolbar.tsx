"use client";

import { useMemo } from "react";
import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import { mockIncidents } from "@/features/incidents/data/mock-incidents";
import type {
  IncidentStatus,
  Severity,
} from "@/features/incidents/types/incident";

interface IncidentsToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  status: IncidentStatus | "ALL";
  onStatusChange: (value: IncidentStatus | "ALL") => void;
  severity: Severity | "ALL";
  onSeverityChange: (value: Severity | "ALL") => void;
  service: string | "ALL";
  onServiceChange: (value: string) => void;
  source: string | "ALL";
  onSourceChange: (value: string) => void;
}

const selectClassName =
  "h-9 cursor-pointer rounded-lg border border-input bg-transparent px-3 text-sm text-foreground outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";

export function IncidentsToolbar({
  search,
  onSearchChange,
  status,
  onStatusChange,
  severity,
  onSeverityChange,
  service,
  onServiceChange,
  source,
  onSourceChange,
}: IncidentsToolbarProps) {
  const services = useMemo(
    () => Array.from(new Set(mockIncidents.map((i) => i.serviceName))).sort(),
    []
  );
  const sources = useMemo(
    () => Array.from(new Set(mockIncidents.map((i) => i.source))).sort(),
    []
  );

  return (
    <div className="flex flex-col items-stretch gap-4 rounded-t-lg border border-border bg-card p-4 md:flex-row md:items-center md:justify-between">
      <div className="relative w-full md:w-96">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-[18px] -translate-y-1/2 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search incidents..."
          aria-label="Search incidents"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          className="h-9 pl-10"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <label className="sr-only" htmlFor="status-filter">
          Filter by status
        </label>
        <select
          id="status-filter"
          value={status}
          onChange={(event) =>
            onStatusChange(event.target.value as IncidentStatus | "ALL")
          }
          className={selectClassName}
        >
          <option value="ALL">All statuses</option>
          <option value="TRIGGERED">Triggered</option>
          <option value="ACKNOWLEDGED">Acknowledged</option>
          <option value="INVESTIGATING">Investigating</option>
          <option value="RESOLVED">Resolved</option>
        </select>

        <label className="sr-only" htmlFor="severity-filter">
          Filter by severity
        </label>
        <select
          id="severity-filter"
          value={severity}
          onChange={(event) =>
            onSeverityChange(event.target.value as Severity | "ALL")
          }
          className={selectClassName}
        >
          <option value="ALL">All severities</option>
          <option value="CRITICAL">Critical</option>
          <option value="HIGH">High</option>
          <option value="MEDIUM">Medium</option>
          <option value="LOW">Low</option>
        </select>

        <label className="sr-only" htmlFor="service-filter">
          Filter by service
        </label>
        <select
          id="service-filter"
          value={service}
          onChange={(event) => onServiceChange(event.target.value)}
          className={selectClassName}
        >
          <option value="ALL">All services</option>
          {services.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>

        <label className="sr-only" htmlFor="source-filter">
          Filter by source
        </label>
        <select
          id="source-filter"
          value={source}
          onChange={(event) => onSourceChange(event.target.value)}
          className={selectClassName}
        >
          <option value="ALL">All sources</option>
          {sources.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
