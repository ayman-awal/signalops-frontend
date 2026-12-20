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
import type { Environment } from "@/features/services/types/service";

export type ServicesSortOrder = "NEWEST" | "OLDEST";

interface ServicesToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  environment: Environment | "ALL";
  onEnvironmentChange: (value: Environment | "ALL") => void;
  sort: ServicesSortOrder;
  onSortChange: (value: ServicesSortOrder) => void;
}

export function ServicesToolbar({
  search,
  onSearchChange,
  environment,
  onEnvironmentChange,
  sort,
  onSortChange,
}: ServicesToolbarProps) {
  return (
    <div className="flex flex-col items-center justify-between gap-4 border-b border-border bg-card p-4 sm:flex-row">
      <div className="relative w-full sm:w-96">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-[18px] -translate-y-1/2 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search services..."
          aria-label="Search services"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          className="h-9 pl-10"
        />
      </div>

      <div className="flex w-full items-center gap-2 sm:w-auto">
        <label htmlFor="environment-filter" className="sr-only">
          Filter by environment
        </label>
        <Select
          value={environment}
          onValueChange={(value) =>
            onEnvironmentChange(value as Environment | "ALL")
          }
        >
          <SelectTrigger
            id="environment-filter"
            className="w-full data-[size=default]:h-9 sm:w-48"
          >
            <SelectValue>
              {environment === "ALL"
                ? "All environments"
                : formatEnumLabel(environment)}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">All environments</SelectItem>
            <SelectItem value="PRODUCTION">Production</SelectItem>
            <SelectItem value="STAGING">Staging</SelectItem>
          </SelectContent>
        </Select>

        <label htmlFor="created-sort" className="sr-only">
          Sort by created date
        </label>
        <Select
          value={sort}
          onValueChange={(value) => onSortChange(value as ServicesSortOrder)}
        >
          <SelectTrigger
            id="created-sort"
            className="w-full data-[size=default]:h-9 sm:w-48"
          >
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
