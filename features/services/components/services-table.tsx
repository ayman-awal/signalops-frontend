"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Server, MoreVertical } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ServicesToolbar } from "@/features/services/components/services-toolbar";
import { mockServices } from "@/features/services/data/mock-services";
import type { Environment, Service } from "@/features/services/types/service";

export function ServicesTable() {
  const [search, setSearch] = useState("");
  const [environment, setEnvironment] = useState<Environment | "ALL">("ALL");

  const filteredServices = useMemo(() => {
    const query = search.trim().toLowerCase();

    return mockServices.filter((service) => {
      const matchesEnvironment =
        environment === "ALL" || service.environment === environment;
      const matchesQuery =
        query.length === 0 ||
        service.name.toLowerCase().includes(query) ||
        service.description.toLowerCase().includes(query);

      return matchesEnvironment && matchesQuery;
    });
  }, [search, environment]);

  return (
    <div className="flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-sm">
      <ServicesToolbar
        search={search}
        onSearchChange={setSearch}
        environment={environment}
        onEnvironmentChange={setEnvironment}
      />

      <div className="overflow-x-auto">
        <table className="w-full min-w-[800px] border-collapse text-left">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="w-[25%] px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Service
              </th>
              <th className="w-[15%] px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Environment
              </th>
              <th className="w-[40%] px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Description
              </th>
              <th className="w-[15%] px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Created
              </th>
              <th className="w-[5%] px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filteredServices.map((service) => (
              <ServiceRow key={service.id} service={service} />
            ))}
            {filteredServices.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-8 text-center text-sm text-muted-foreground"
                >
                  No services match your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between border-t border-border bg-card p-4">
        <span className="text-sm text-muted-foreground">
          Showing {filteredServices.length} of {mockServices.length} services
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            disabled
            className="h-8 rounded border border-border px-3 text-sm text-muted-foreground transition-colors hover:bg-accent disabled:opacity-50"
          >
            Previous
          </button>
          <button
            type="button"
            className="h-8 rounded border border-border px-3 text-sm text-muted-foreground transition-colors hover:bg-accent"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

function ServiceRow({ service }: { service: Service }) {
  const router = useRouter();

  return (
    <tr
      onClick={() => router.push(`/services/${service.id}`)}
      className="group cursor-pointer transition-colors hover:bg-accent"
    >
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex size-8 items-center justify-center rounded bg-muted text-muted-foreground">
            <Server className="size-[18px]" />
          </div>
          <Link
            href={`/services/${service.id}`}
            className="font-semibold text-foreground hover:text-primary hover:underline"
          >
            {service.name}
          </Link>
        </div>
      </td>
      <td className="px-4 py-3">
        <Badge variant={service.environment === "PRODUCTION" ? "destructive" : "secondary"}>
          {service.environment}
        </Badge>
      </td>
      <td className="px-4 py-3">
        <span className="block truncate text-muted-foreground">
          {service.description}
        </span>
      </td>
      <td className="px-4 py-3 text-muted-foreground">{service.createdAt}</td>
      <td className="px-4 py-3 text-right">
        <div onClick={(event) => event.stopPropagation()}>
          <DropdownMenu>
            <DropdownMenuTrigger
              className="rounded p-1 text-muted-foreground opacity-0 transition-colors hover:bg-muted focus:opacity-100 group-hover:opacity-100"
              aria-label={`Actions for ${service.name}`}
            >
              <MoreVertical className="size-[18px]" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                onClick={() => router.push(`/services/${service.id}`)}
              >
                View details
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => console.log("Edit", service.id)}
              >
                Edit
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                variant="destructive"
                onClick={() => console.log("Delete", service.id)}
              >
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </td>
    </tr>
  );
}
