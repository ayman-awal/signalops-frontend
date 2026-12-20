"use client";

import { ErrorState } from "@/components/ui/error-state";

export function DashboardErrorState({
  onRetry,
  isRetrying = false,
}: {
  onRetry: () => void;
  isRetrying?: boolean;
}) {
  return (
    <ErrorState
      onRetry={onRetry}
      isRetrying={isRetrying}
      title="Unable to load dashboard data."
      message="We couldn't retrieve the latest dashboard summary."
    />
  );
}
