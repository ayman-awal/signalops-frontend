"use client";

import { CircleAlert, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function ServiceErrorState({
  onRetry,
  isRetrying = false,
  title = "Unable to load service data.",
  message = "We couldn't retrieve this service's details.",
}: {
  onRetry: () => void;
  isRetrying?: boolean;
  title?: string;
  message?: string;
}) {
  return (
    <Card className="w-full max-w-md py-8 text-center">
      <CardContent className="flex flex-col items-center">
        <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
          <CircleAlert className="size-6" />
        </div>
        <h3 className="mb-2 font-semibold text-foreground">{title}</h3>
        <p className="mb-6 text-muted-foreground">{message}</p>
        <Button
          type="button"
          size="lg"
          onClick={onRetry}
          disabled={isRetrying}
        >
          <RefreshCw className={cn("size-4", isRetrying && "animate-spin")} />
          Try again
        </Button>
      </CardContent>
    </Card>
  );
}
