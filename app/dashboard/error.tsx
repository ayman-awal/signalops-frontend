"use client";

import { useEffect, useState } from "react";
import { CircleAlert, RefreshCw } from "lucide-react";

import { cn } from "@/lib/utils";

export default function DashboardError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  const [isRetrying, setIsRetrying] = useState(false);

  useEffect(() => {
    console.error(error);
  }, [error]);

  const handleRetry = () => {
    setIsRetrying(true);
    unstable_retry();
    setTimeout(() => setIsRetrying(false), 2000);
  };

  return (
    <div className="flex min-h-[calc(100vh-88px)] items-center justify-center">
      <div className="flex w-full max-w-md flex-col items-center rounded-lg border border-border bg-card p-8 text-center shadow-sm">
        <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
          <CircleAlert className="size-6" />
        </div>
        <h3 className="mb-2 font-semibold text-foreground">
          Unable to load dashboard data
        </h3>
        <p className="mb-6 text-muted-foreground">
          We couldn&apos;t retrieve the latest dashboard summary.
        </p>
        <button
          type="button"
          onClick={handleRetry}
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
    </div>
  );
}
