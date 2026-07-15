export type Severity = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";

export type IncidentStatus =
  | "TRIGGERED"
  | "ACKNOWLEDGED"
  | "INVESTIGATING"
  | "RESOLVED";

export interface Incident {
  id: string;
  displayId: string;
  title: string;
  serviceName: string;
  severity: Severity;
  status: IncidentStatus;
  source: string;
  createdAt: string;
  createdAtIso: string;
}

export type TimelineEventType =
  | "ALERT_RECEIVED"
  | "INCIDENT_CREATED"
  | "STATUS_CHANGED"
  | "ACKNOWLEDGED"
  | "INVESTIGATION_STARTED"
  | "RESOLVED"
  | "COMMENT_ADDED";

export interface TimelineEvent {
  id: string;
  type: TimelineEventType;
  message: string;
  timestamp: string;
  actorId: number | null;
  actorName: string | null;
  actorEmail: string | null;
}

export interface IncidentComment {
  id: string;
  authorName: string;
  timestamp: string;
  body: string;
}

export interface IncidentDetail {
  id: string;
  displayId: string;
  title: string;
  description: string;
  serviceName: string;
  severity: Severity;
  status: IncidentStatus;
  source: string;
  createdAt: string;
  acknowledgedAt: string | null;
  investigatingAt: string | null;
  resolvedAt: string | null;
  timelineEvents: TimelineEvent[];
}

export interface IncidentEventResponse {
  id: number;
  eventType: TimelineEventType;
  message: string;
  createdAt: string;
  actorId: number | null;
  actorName: string | null;
  actorEmail: string | null;
}

export interface IncidentListItemResponse {
  id: number;
  serviceId: number;
  serviceName: string;
  title: string;
  description: string;
  severity: Severity;
  status: IncidentStatus;
  source: string;
  createdAt: string;
  acknowledgedAt: string | null;
  investigatingAt: string | null;
  resolvedAt: string | null;
}

export interface IncidentDetailResponse extends IncidentListItemResponse {
  events: IncidentEventResponse[];
}

export interface IncidentCommentResponse {
  id: number;
  incidentId: number;
  userId: number;
  userName: string;
  comment: string;
  createdAt: string;
}
