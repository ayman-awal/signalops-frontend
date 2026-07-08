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
  comments: IncidentComment[];
}
