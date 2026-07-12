import { apiClient } from "@/lib/api/client";
import type {
  IncidentDetailResponse,
  IncidentListItemResponse,
} from "@/features/incidents/types/incident";

export async function getIncidents(): Promise<IncidentListItemResponse[]> {
  const response = await apiClient.get<IncidentListItemResponse[]>(
    "/api/incidents"
  );
  return response.data;
}

export async function getIncident(id: string): Promise<IncidentDetailResponse> {
  const response = await apiClient.get<IncidentDetailResponse>(
    `/api/incidents/${id}`
  );
  return response.data;
}
