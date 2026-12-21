"use client";

import { formatEnumLabel } from "@/lib/format";

import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type {
  IncidentStatus,
  Severity,
} from "@/features/incidents/types/incident";

export type IncidentsSortOrder = "NEWEST" | "OLDEST";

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
  sort: IncidentsSortOrder;
  onSortChange: (value: IncidentsSortOrder) => void;
  services: string[];
  sources: string[];
}

const triggerClassName = "w-full min-w-0 data-[size=default]:h-9 sm:w-[150px]";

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
  sort,
  onSortChange,
  services,
  sources,
}: IncidentsToolbarProps) {
  return (
    <div className="flex flex-col items-stretch gap-3 border-b border-border bg-card p-4">
      <div className="relative w-full max-w-md">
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

      <div className="grid grid-cols-2 items-center gap-2 sm:flex sm:flex-wrap">
        <label className="sr-only" htmlFor="status-filter">
          Filter by status
        </label>
        <Select
          value={status}
          onValueChange={(value) =>
            onStatusChange(value as IncidentStatus | "ALL")
          }
        >
          <SelectTrigger id="status-filter" className={triggerClassName}>
            <SelectValue>
              {status === "ALL" ? "All statuses" : formatEnumLabel(status)}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">All statuses</SelectItem>
            <SelectItem value="TRIGGERED">Triggered</SelectItem>
            <SelectItem value="ACKNOWLEDGED">Acknowledged</SelectItem>
            <SelectItem value="INVESTIGATING">Investigating</SelectItem>
            <SelectItem value="RESOLVED">Resolved</SelectItem>
          </SelectContent>
        </Select>

        <label className="sr-only" htmlFor="severity-filter">
          Filter by severity
        </label>
        <Select
          value={severity}
          onValueChange={(value) => onSeverityChange(value as Severity | "ALL")}
        >
          <SelectTrigger id="severity-filter" className={triggerClassName}>
            <SelectValue>
              {severity === "ALL"
                ? "All severities"
                : formatEnumLabel(severity)}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">All severities</SelectItem>
            <SelectItem value="CRITICAL">Critical</SelectItem>
            <SelectItem value="HIGH">High</SelectItem>
            <SelectItem value="MEDIUM">Medium</SelectItem>
            <SelectItem value="LOW">Low</SelectItem>
          </SelectContent>
        </Select>

        <label className="sr-only" htmlFor="service-filter">
          Filter by service
        </label>
        <Select
          value={service}
          onValueChange={(value) => onServiceChange(value ?? "ALL")}
        >
          <SelectTrigger id="service-filter" className={triggerClassName}>
            <SelectValue>
              {service === "ALL" ? "All services" : service}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">All services</SelectItem>
            {services.map((name) => (
              <SelectItem key={name} value={name}>
                {name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <label className="sr-only" htmlFor="source-filter">
          Filter by source
        </label>
        <Select
          value={source}
          onValueChange={(value) => onSourceChange(value ?? "ALL")}
        >
          <SelectTrigger id="source-filter" className={triggerClassName}>
            <SelectValue>
              {source === "ALL" ? "All sources" : source}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">All sources</SelectItem>
            {sources.map((name) => (
              <SelectItem key={name} value={name}>
                {name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <label className="sr-only" htmlFor="created-sort">
          Sort by created date
        </label>
        <Select
          value={sort}
          onValueChange={(value) => onSortChange(value as IncidentsSortOrder)}
        >
          <SelectTrigger id="created-sort" className={triggerClassName}>
            <SelectValue>
              {sort === "NEWEST" ? "Newest first" : "Oldest first"}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="NEWEST">Newest first</SelectItem>
            <SelectItem value="OLDEST">Oldest first</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
