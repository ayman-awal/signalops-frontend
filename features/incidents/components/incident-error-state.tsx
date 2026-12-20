"use client";

import { ErrorState } from "@/components/ui/error-state";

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
    <ErrorState
      onRetry={onRetry}
      isRetrying={isRetrying}
      title={title}
      message={message}
    />
  );
}
