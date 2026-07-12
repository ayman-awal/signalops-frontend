import { apiClient } from "@/lib/api/client";
import type {
  CreateServiceRequest,
  MonitoredServiceResponse,
  UpdateServiceRequest,
} from "@/features/services/types/service";

export async function getServices(): Promise<MonitoredServiceResponse[]> {
  const response = await apiClient.get<MonitoredServiceResponse[]>(
    "/api/monitored-services"
  );
  return response.data;
}

export async function createService(
  payload: CreateServiceRequest
): Promise<MonitoredServiceResponse> {
  const response = await apiClient.post<MonitoredServiceResponse>(
    "/api/monitored-services",
    payload
  );
  return response.data;
}

export async function getService(
  id: string
): Promise<MonitoredServiceResponse> {
  const response = await apiClient.get<MonitoredServiceResponse>(
    `/api/monitored-services/${id}`
  );
  return response.data;
}

export async function updateService(
  id: string,
  payload: UpdateServiceRequest
): Promise<MonitoredServiceResponse> {
  const response = await apiClient.patch<MonitoredServiceResponse>(
    `/api/monitored-services/${id}`,
    payload
  );
  return response.data;
}

export async function deleteService(id: string): Promise<void> {
  await apiClient.delete(`/api/monitored-services/${id}`);
}
