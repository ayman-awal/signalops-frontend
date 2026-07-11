import { apiClient } from "@/lib/api/client";
import type { DashboardSummary } from "@/features/dashboard/types/dashboard";

export async function getDashboardSummary(): Promise<DashboardSummary> {
  const response = await apiClient.get<DashboardSummary>(
    "/api/dashboard/summary"
  );
  return response.data;
}
