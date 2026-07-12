"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, MoreVertical, Pencil } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { EditServiceModal } from "@/features/services/components/edit-service-modal";
import { DeleteServiceDialog } from "@/features/services/components/delete-service-dialog";
import type { ServiceDetail } from "@/features/services/types/service";

export function ServiceHeader({ service }: { service: ServiceDetail }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  return (
    <div className="mb-6 flex items-start justify-between gap-4">
      <div className="flex flex-col gap-2">
        <button
          type="button"
          onClick={() => router.back()}
          className="inline-flex cursor-pointer items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="size-4" />
          Back
        </button>
        <div className="flex items-center gap-3">
          <h1 className="text-[32px] font-semibold leading-tight text-foreground">
            {service.name}
          </h1>
          <Badge
            className={cn(
              "border-none",
              service.environment === "PRODUCTION"
                ? "bg-destructive/10 text-destructive"
                : "bg-muted text-muted-foreground"
            )}
          >
            {service.environment}
          </Badge>
        </div>
        <p className="text-muted-foreground">{service.description}</p>
      </div>

      <div className="flex flex-shrink-0 items-center gap-2">
        <Button
          type="button"
          variant="outline"
          className="h-9 gap-2"
          onClick={() => setEditOpen(true)}
        >
          <Pencil className="size-4" />
          Edit service
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger
            className="rounded-lg border border-transparent p-2 text-muted-foreground transition-colors hover:bg-accent"
            aria-label="More actions"
          >
            <MoreVertical className="size-[18px]" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem
              variant="destructive"
              onClick={() => setDeleteOpen(true)}
            >
              Delete service
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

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
        onDeleted={() => {
          queryClient.invalidateQueries({ queryKey: ["services"] });
          router.push("/services");
        }}
      />
    </div>
  );
}
