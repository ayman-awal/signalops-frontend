"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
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
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import {
  ServicesToolbar,
  type ServicesSortOrder,
} from "@/features/services/components/services-toolbar";
import { EditServiceModal } from "@/features/services/components/edit-service-modal";
import { DeleteServiceDialog } from "@/features/services/components/delete-service-dialog";
import type { Environment, Service } from "@/features/services/types/service";

export function ServicesTable({ services }: { services: Service[] }) {
  const [search, setSearch] = useState("");
  const [environment, setEnvironment] = useState<Environment | "ALL">("ALL");
  const [sort, setSort] = useState<ServicesSortOrder>("NEWEST");

  const filteredServices = useMemo(() => {
    const query = search.trim().toLowerCase();

    return services
      .filter((service) => {
        const matchesEnvironment =
          environment === "ALL" || service.environment === environment;
        const matchesQuery =
          query.length === 0 ||
          service.name.toLowerCase().includes(query) ||
          service.description.toLowerCase().includes(query);

        return matchesEnvironment && matchesQuery;
      })
      .sort((a, b) => {
        const diff =
          new Date(a.createdAtIso).getTime() -
          new Date(b.createdAtIso).getTime();
        return sort === "NEWEST" ? -diff : diff;
      });
  }, [services, search, environment, sort]);

  return (
    <div className="flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-sm">
      <ServicesToolbar
        search={search}
        onSearchChange={setSearch}
        environment={environment}
        onEnvironmentChange={setEnvironment}
        sort={sort}
        onSortChange={setSort}
      />

      <Table className="min-w-[800px]">
        <TableHeader>
          <TableRow>
            <TableHead className="w-[25%]">Service</TableHead>
            <TableHead className="w-[15%]">Environment</TableHead>
            <TableHead className="w-[40%]">Description</TableHead>
            <TableHead className="w-[15%]">Created</TableHead>
            <TableHead className="w-[5%] text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredServices.map((service) => (
            <ServiceRow key={service.id} service={service} />
          ))}
          {filteredServices.length === 0 && (
            <TableRow>
              <TableCell
                colSpan={5}
                className="py-8 text-center text-sm text-muted-foreground"
              >
                No services match your search.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>

      <div className="flex items-center justify-between border-t border-border bg-card p-4">
        <span className="text-sm text-muted-foreground">
          Showing {filteredServices.length} of {services.length} services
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
  const queryClient = useQueryClient();
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  return (
    <>
      <TableRow
        onClick={() => router.push(`/services/${service.id}`)}
        className="group cursor-pointer hover:bg-accent"
      >
        <TableCell>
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
        </TableCell>
        <TableCell>
          <Badge variant={service.environment === "PRODUCTION" ? "destructive" : "secondary"}>
            {service.environment}
          </Badge>
        </TableCell>
        <TableCell>
          <span className="block truncate text-muted-foreground">
            {service.description}
          </span>
        </TableCell>
        <TableCell className="text-muted-foreground">{service.createdAt}</TableCell>
        <TableCell className="text-right">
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
                <DropdownMenuItem onClick={() => setEditOpen(true)}>
                  Edit
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  variant="destructive"
                  onClick={() => setDeleteOpen(true)}
                >
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </TableCell>
      </TableRow>

      <EditServiceModal
        service={service}
        open={editOpen}
        onOpenChange={setEditOpen}
      />
      <DeleteServiceDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        serviceId={service.id}
        serviceName={service.name}
        onDeleted={() =>
          queryClient.invalidateQueries({ queryKey: ["services"] })
        }
      />
    </>
  );
}
