import { apiClient } from "@/lib/api/client";
import type {
  IncidentCommentResponse,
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

export async function getIncidentComments(
  incidentId: string
): Promise<IncidentCommentResponse[]> {
  const response = await apiClient.get<IncidentCommentResponse[]>(
    `/api/incidents/${incidentId}/comments`
  );
  return response.data;
}

export async function postIncidentComment(
  incidentId: string,
  comment: string
): Promise<IncidentCommentResponse> {
  const response = await apiClient.post<IncidentCommentResponse>(
    `/api/incidents/${incidentId}/comments`,
    { comment }
  );
  return response.data;
}

export async function acknowledgeIncident(
  id: string
): Promise<IncidentListItemResponse> {
  const response = await apiClient.patch<IncidentListItemResponse>(
    `/api/incidents/${id}/acknowledge`
  );
  return response.data;
}

export async function investigateIncident(
  id: string
): Promise<IncidentListItemResponse> {
  const response = await apiClient.patch<IncidentListItemResponse>(
    `/api/incidents/${id}/investigate`
  );
  return response.data;
}

export async function resolveIncident(
  id: string
): Promise<IncidentListItemResponse> {
  const response = await apiClient.patch<IncidentListItemResponse>(
    `/api/incidents/${id}/resolve`
  );
  return response.data;
}
