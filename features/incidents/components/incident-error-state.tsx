"use client";

import { CircleAlert, RefreshCw } from "lucide-react";

import { cn } from "@/lib/utils";

export function IncidentErrorState({
  onRetry,
  isRetrying = false,
  title = "Unable to load incident data.",
  message = "We couldn't retrieve this incident's details.",
}: {
  onRetry: () => void;
  isRetrying?: boolean;
  title?: string;
  message?: string;
}) {
  return (
    <div className="flex w-full max-w-md flex-col items-center rounded-lg border border-border bg-card p-8 text-center shadow-sm">
      <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
        <CircleAlert className="size-6" />
      </div>
      <h3 className="mb-2 font-semibold text-foreground">{title}</h3>
      <p className="mb-6 text-muted-foreground">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        disabled={isRetrying}
        className={cn(
          "flex h-9 items-center gap-2 rounded bg-primary px-6 font-semibold text-primary-foreground transition-all hover:opacity-90 active:scale-95",
          isRetrying && "cursor-wait opacity-70"
        )}
      >
        <RefreshCw className={cn("size-4", isRetrying && "animate-spin")} />
        Try again
      </button>
    </div>
  );
}
