"use client";

import { Server } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function ServiceNotFound() {
  return (
    <div className="mx-auto max-w-[1440px]">
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="flex w-full max-w-md flex-col items-center rounded-lg border border-border bg-card p-8 text-center shadow-sm">
          <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <Server className="size-6" />
          </div>
          <h3 className="mb-2 font-semibold text-foreground">
            Service not found
          </h3>
          <p className="mb-6 text-muted-foreground">
            The monitored service may have been removed or the link is
            invalid.
          </p>
          <Button
            type="button"
            onClick={() => {
              window.location.href = "/services";
            }}
          >
            Back to services
          </Button>
        </div>
      </div>
    </div>
  );
}
