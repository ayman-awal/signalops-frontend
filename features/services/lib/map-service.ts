import { formatDate, formatDateTime } from "@/features/services/lib/format";
import type {
  MonitoredServiceResponse,
  Service,
  ServiceDetail,
} from "@/features/services/types/service";

export function mapServiceResponseToDetail(
  response: MonitoredServiceResponse
): ServiceDetail {
  return {
    id: String(response.id),
    name: response.name,
    description: response.description ?? "",
    environment: response.environment,
    webhookUrl: response.webhookUrl,
    webhookSecret: response.webhookSecret,
    createdAt: formatDateTime(response.createdAt),
    updatedAt: formatDateTime(response.updatedAt),
  };
}

export function mapServiceResponseToListItem(
  response: MonitoredServiceResponse
): Service {
  return {
    id: String(response.id),
    name: response.name,
    description: response.description ?? "",
    environment: response.environment,
    createdAt: formatDate(response.createdAt),
    createdAtIso: response.createdAt,
  };
}
