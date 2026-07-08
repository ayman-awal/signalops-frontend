"use client";

import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import type { Environment } from "@/features/services/types/service";

interface ServicesToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  environment: Environment | "ALL";
  onEnvironmentChange: (value: Environment | "ALL") => void;
}

export function ServicesToolbar({
  search,
  onSearchChange,
  environment,
  onEnvironmentChange,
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
        <select
          id="environment-filter"
          value={environment}
          onChange={(event) =>
            onEnvironmentChange(event.target.value as Environment | "ALL")
          }
          className="h-9 w-full cursor-pointer rounded-lg border border-input bg-transparent px-3 text-sm text-foreground outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 sm:w-48"
        >
          <option value="ALL">All environments</option>
          <option value="PRODUCTION">Production</option>
          <option value="STAGING">Staging</option>
        </select>
      </div>
    </div>
  );
}
