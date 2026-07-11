"use client";

import { useEffect, useState } from "react";

import { DashboardErrorState } from "@/features/dashboard/components/dashboard-error-state";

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
      <DashboardErrorState onRetry={handleRetry} isRetrying={isRetrying} />
    </div>
  );
}
