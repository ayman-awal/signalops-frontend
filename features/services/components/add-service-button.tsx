"use client";

import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function AddServiceButton({
  className,
  ...props
}: React.ComponentProps<typeof Button>) {
  return (
    <Button type="button" className={cn("gap-2", className)} {...props}>
      <Plus className="size-[18px]" />
      Add service
    </Button>
  );
}
