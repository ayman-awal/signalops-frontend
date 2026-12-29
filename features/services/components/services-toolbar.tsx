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
    <div className="flex flex-col items-stretch justify-between gap-3 border-b border-border bg-card p-4 lg:flex-row lg:items-center">
      <div className="relative w-full lg:max-w-sm">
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

      <div className="grid w-full gap-2 sm:flex sm:items-center lg:w-auto">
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
            className="min-w-0 w-full sm:flex-1 data-[size=default]:h-9 lg:w-44 lg:flex-none"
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
            className="min-w-0 w-full sm:flex-1 data-[size=default]:h-9 lg:w-36 lg:flex-none"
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
