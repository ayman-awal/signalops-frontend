"use client";

import { formatEnumLabel } from "@/lib/format";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { Server, MoreVertical } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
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
import { TablePagination } from "@/components/ui/table-pagination";
import { usePersistedPageSize } from "@/lib/hooks/use-persisted-page-size";
import {
  ServicesToolbar,
  type ServicesSortOrder,
} from "@/features/services/components/services-toolbar";
import { EditServiceModal } from "@/features/services/components/edit-service-modal";
import { DeleteServiceDialog } from "@/features/services/components/delete-service-dialog";
import type { Environment, Service } from "@/features/services/types/service";

const DEFAULT_PAGE_SIZE = 10;

export function ServicesTable({ services }: { services: Service[] }) {
  const [search, setSearch] = useState("");
  const [environment, setEnvironment] = useState<Environment | "ALL">("ALL");
  const [sort, setSort] = useState<ServicesSortOrder>("NEWEST");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = usePersistedPageSize(
    "signalops_services_page_size",
    DEFAULT_PAGE_SIZE,
  );

  const withPageReset =
    <T,>(setter: (value: T) => void) =>
    (value: T) => {
      setter(value);
      setPage(1);
    };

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

  const totalPages = Math.max(1, Math.ceil(filteredServices.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const startIndex = (currentPage - 1) * pageSize;
  const pageServices = filteredServices.slice(
    startIndex,
    startIndex + pageSize,
  );

  return (
    <Card className="gap-0 py-0">
      <ServicesToolbar
        search={search}
        onSearchChange={withPageReset(setSearch)}
        environment={environment}
        onEnvironmentChange={withPageReset(setEnvironment)}
        sort={sort}
        onSortChange={withPageReset(setSort)}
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
          {pageServices.map((service) => (
            <ServiceRow key={service.id} service={service} />
          ))}
          {pageServices.length === 0 && (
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

      <TablePagination
        page={currentPage}
        totalPages={totalPages}
        pageSize={pageSize}
        onPageChange={setPage}
        onPageSizeChange={(size) => {
          setPageSize(size);
          setPage(1);
        }}
        totalItems={filteredServices.length}
        itemLabel="services"
      />
    </Card>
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
          <Badge
            variant={
              service.environment === "PRODUCTION" ? "outline" : "secondary"
            }
          >
            {formatEnumLabel(service.environment)}
          </Badge>
        </TableCell>
        <TableCell>
          <span className="block truncate text-muted-foreground">
            {service.description}
          </span>
        </TableCell>
        <TableCell className="text-muted-foreground">
          {service.createdAt}
        </TableCell>
        <TableCell className="text-right">
          <div onClick={(event) => event.stopPropagation()}>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={<Button variant="ghost" size="icon-sm" />}
                className="text-muted-foreground"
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
