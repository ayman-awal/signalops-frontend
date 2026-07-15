import { formatDateTime, formatRelativeTime } from "@/features/incidents/lib/format";
import type {
  Incident,
  IncidentComment,
  IncidentCommentResponse,
  IncidentDetail,
  IncidentDetailResponse,
  IncidentListItemResponse,
} from "@/features/incidents/types/incident";

function formatDisplayId(id: number): string {
  return `INC-${String(id).padStart(4, "0")}`;
}

export function mapIncidentResponseToListItem(
  response: IncidentListItemResponse
): Incident {
  return {
    id: String(response.id),
    displayId: formatDisplayId(response.id),
    title: response.title,
    serviceName: response.serviceName,
    severity: response.severity,
    status: response.status,
    source: response.source,
    createdAt: formatRelativeTime(response.createdAt),
    createdAtIso: response.createdAt,
  };
}

export function mapIncidentResponseToDetail(
  response: IncidentDetailResponse
): IncidentDetail {
  return {
    id: String(response.id),
    displayId: formatDisplayId(response.id),
    title: response.title,
    description: response.description,
    serviceName: response.serviceName,
    severity: response.severity,
    status: response.status,
    source: response.source,
    createdAt: formatDateTime(response.createdAt),
    acknowledgedAt: response.acknowledgedAt
      ? formatDateTime(response.acknowledgedAt)
      : null,
    investigatingAt: response.investigatingAt
      ? formatDateTime(response.investigatingAt)
      : null,
    resolvedAt: response.resolvedAt ? formatDateTime(response.resolvedAt) : null,
    timelineEvents: response.events.map((event) => ({
      id: String(event.id),
      type: event.eventType,
      message: event.message,
      timestamp: formatDateTime(event.createdAt),
      actorId: event.actorId,
      actorName: event.actorName,
      actorEmail: event.actorEmail,
    })),
  };
}

export function mapCommentResponseToComment(
  response: IncidentCommentResponse
): IncidentComment {
  return {
    id: String(response.id),
    authorName: response.userName,
    timestamp: formatDateTime(response.createdAt),
    body: response.comment,
  };
}
