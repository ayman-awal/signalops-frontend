export type IncidentSeverity = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";

export type IncidentStatus =
  | "TRIGGERED"
  | "ACKNOWLEDGED"
  | "INVESTIGATING"
  | "RESOLVED";

export interface DashboardRecentIncident {
  id: number;
  title: string;
  serviceName: string;
  severity: IncidentSeverity;
  status: IncidentStatus;
  source: string;
  createdAt: string;
}

export interface DashboardSummary {
  servicesMonitored: number;
  activeIncidents: number;
  criticalIncidents: number;
  resolvedIncidents: number;
  averageMttrMinutes: number | null;
  recentIncidents: DashboardRecentIncident[];
}
