"use client";

import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

export function AddServiceButton() {
  return (
    <Button
      type="button"
      onClick={() => console.log("Add service clicked")}
      className="gap-2"
    >
      <Plus className="size-[18px]" />
      Add service
    </Button>
  );
}
