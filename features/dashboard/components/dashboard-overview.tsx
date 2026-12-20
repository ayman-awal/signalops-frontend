"use client";

import { useQuery } from "@tanstack/react-query";
import { Server, AlertTriangle, Siren, Clock } from "lucide-react";

import { getDashboardSummary } from "@/features/dashboard/api/dashboard-api";
import { MetricCard } from "@/components/metric-card";
import { RecentIncidentsTable } from "@/features/dashboard/components/recent-incidents-table";
import { SeverityBreakdown } from "@/features/dashboard/components/severity-breakdown";
import { ResolvedSummary } from "@/features/dashboard/components/resolved-summary";
import { DashboardSkeleton } from "@/features/dashboard/components/dashboard-skeleton";
import { DashboardErrorState } from "@/features/dashboard/components/dashboard-error-state";
import { formatMttr } from "@/features/dashboard/lib/format";
import type { IncidentSeverity } from "@/features/dashboard/types/dashboard";

export function DashboardOverview() {
  const query = useQuery({
    queryKey: ["dashboard-summary"],
    queryFn: getDashboardSummary,
  });

  if (query.isLoading) {
    return <DashboardSkeleton />;
  }

  if (query.isError || !query.data) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <DashboardErrorState
          onRetry={() => query.refetch()}
          isRetrying={query.isFetching}
        />
      </div>
    );
  }

  const data = query.data;

  // The backend does not yet return a per-severity breakdown of active
  // incidents, so counts here are derived from `recentIncidents` only.
  // This is a temporary approximation — replace with real counts once
  // the backend exposes `activeIncidentsBySeverity`.
  const activeSeverityCounts: Record<IncidentSeverity, number> = {
    CRITICAL: 0,
    HIGH: 0,
    MEDIUM: 0,
    LOW: 0,
  };
  for (const incident of data.recentIncidents) {
    if (incident.status !== "RESOLVED") {
      activeSeverityCounts[incident.severity] += 1;
    }
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          label="Services Monitored"
          value={data.servicesMonitored}
          description="Registered services"
          icon={Server}
        />
        <MetricCard
          label="Active Incidents"
          value={data.activeIncidents}
          description="Not yet resolved"
          icon={AlertTriangle}
        />
        <MetricCard
          label="Critical Incidents"
          value={data.criticalIncidents}
          description="Active critical severity"
          icon={Siren}
          valueClassName="text-destructive"
        />
        <MetricCard
          label="Average MTTR"
          value={formatMttr(data.averageMttrMinutes)}
          description="Resolved incidents only"
          icon={Clock}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(280px,1fr)]">
        <RecentIncidentsTable incidents={data.recentIncidents} />
        <div className="flex min-w-0 flex-col gap-6">
          <SeverityBreakdown counts={activeSeverityCounts} />
          <ResolvedSummary count={data.resolvedIncidents} />
        </div>
      </div>
    </>
  );
}
