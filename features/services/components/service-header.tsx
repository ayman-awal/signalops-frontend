"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, FlaskConical, MoreVertical, Pencil } from "lucide-react";

import { EnvironmentBadge } from "@/features/services/components/environment-badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { EditServiceModal } from "@/features/services/components/edit-service-modal";
import { DeleteServiceDialog } from "@/features/services/components/delete-service-dialog";
import type { ServiceDetail } from "@/features/services/types/service";

export function ServiceHeader({ service }: { service: ServiceDetail }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  return (
    <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
      <div className="flex flex-col gap-2">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => router.back()}
          className="w-fit text-muted-foreground"
        >
          <ArrowLeft className="size-4" />
          Back
        </Button>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="min-w-0 break-words text-[26px] font-semibold leading-tight tracking-tight text-foreground">
            {service.name}
          </h1>
          <EnvironmentBadge environment={service.environment} />
        </div>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          {service.description}
        </p>
      </div>

      <div className="flex flex-shrink-0 items-center gap-2">
        <Button
          render={<Link href={`/services/${service.id}/test`} />}
          nativeButton={false}
          variant="outline"
          size="lg"
        >
          <FlaskConical className="size-4" />
          Test webhook
        </Button>
        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={() => setEditOpen(true)}
        >
          <Pencil className="size-4" />
          Edit service
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button variant="ghost" size="icon-lg" />}
            className="text-muted-foreground"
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
