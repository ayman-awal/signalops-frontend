export interface IncidentNotificationEvent {
  schemaVersion: 1;
  eventId: string;
  eventType:
    "INCIDENT_CREATED" | "INCIDENT_UPDATED" | "INCIDENT_STATUS_CHANGED";
  incidentId: number;
  serviceId: number;
  severity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
  status: "TRIGGERED" | "ACKNOWLEDGED" | "INVESTIGATING" | "RESOLVED";
  occurredAt: string;
}

export function parseIncidentEvent(
  body: string,
): IncidentNotificationEvent | null {
  try {
    const event = JSON.parse(body);
    if (
      !event ||
      event.schemaVersion !== 1 ||
      typeof event.eventId !== "string" ||
      !event.eventId ||
      event.eventId.length > 128 ||
      ![
        "INCIDENT_CREATED",
        "INCIDENT_UPDATED",
        "INCIDENT_STATUS_CHANGED",
      ].includes(event.eventType) ||
      !Number.isSafeInteger(event.incidentId) ||
      event.incidentId <= 0 ||
      !Number.isSafeInteger(event.serviceId) ||
      event.serviceId <= 0 ||
      !["CRITICAL", "HIGH", "MEDIUM", "LOW"].includes(event.severity) ||
      !["TRIGGERED", "ACKNOWLEDGED", "INVESTIGATING", "RESOLVED"].includes(
        event.status,
      ) ||
      typeof event.occurredAt !== "string" ||
      !Number.isFinite(Date.parse(event.occurredAt))
    )
      return null;
    // Keep only the dedicated event contract, never arbitrary payload fields.
    return {
      schemaVersion: 1,
      eventId: event.eventId,
      eventType: event.eventType,
      incidentId: event.incidentId,
      serviceId: event.serviceId,
      severity: event.severity,
      status: event.status,
      occurredAt: event.occurredAt,
    };
  } catch {
    return null;
  }
}

export function websocketUrl(
  apiBase: string | undefined,
  override: string | undefined,
  pageOrigin: string,
): string {
  if (!apiBase && !override)
    throw new Error("WebSocket endpoint is not configured.");
  const url = override
    ? new URL(override, pageOrigin)
    : new URL("/ws", new URL(apiBase!, pageOrigin));
  if (url.protocol === "https:") url.protocol = "wss:";
  else if (url.protocol === "http:") url.protocol = "ws:";
  if (
    !["ws:", "wss:"].includes(url.protocol) ||
    url.username ||
    url.password ||
    url.search ||
    url.hash
  )
    throw new Error("Invalid WebSocket endpoint.");
  return url.href;
}

export function notificationTitle(event: IncidentNotificationEvent): string {
  const label = (value: string) =>
    value.charAt(0) + value.slice(1).toLowerCase();
  if (event.eventType === "INCIDENT_CREATED")
    return `New incident · ${label(event.severity)}`;
  if (event.eventType === "INCIDENT_STATUS_CHANGED")
    return `Incident ${label(event.status).toLowerCase()}`;
  return "Incident updated";
}
