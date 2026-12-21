"use client";

import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { IncidentNotificationsProvider } from "@/features/notifications/components/incident-notifications-provider";

export function QueryProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <IncidentNotificationsProvider>{children}</IncidentNotificationsProvider>
    </QueryClientProvider>
  );
}
