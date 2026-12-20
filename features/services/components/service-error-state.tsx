"use client";

import { ErrorState } from "@/components/ui/error-state";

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
    <ErrorState
      onRetry={onRetry}
      isRetrying={isRetrying}
      title={title}
      message={message}
    />
  );
}
