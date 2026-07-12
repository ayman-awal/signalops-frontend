"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, Pencil, MoreVertical } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import type { ServiceDetail } from "@/features/services/data/mock-service-details";

export function ServiceHeader({ service }: { service: ServiceDetail }) {
  const router = useRouter();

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
          onClick={() => console.log("Edit service", service.id)}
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
              onClick={() => console.log("Delete service", service.id)}
            >
              Delete service
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
