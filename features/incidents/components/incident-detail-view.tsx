"use client";

import { notFound } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

import { getIncident } from "@/features/incidents/api/incidents-api";
import { mapIncidentResponseToDetail } from "@/features/incidents/lib/map-incident";
import { IncidentHeader } from "@/features/incidents/components/incident-header";
import { IncidentOverview } from "@/features/incidents/components/incident-overview";
import { IncidentTimeline } from "@/features/incidents/components/incident-timeline";
import { IncidentComments } from "@/features/incidents/components/incident-comments";
import { IncidentDetailsCard } from "@/features/incidents/components/incident-details-card";
import { IncidentLifecycle } from "@/features/incidents/components/incident-lifecycle";
import { IncidentDetailSkeleton } from "@/features/incidents/components/incident-detail-skeleton";
import { IncidentErrorState } from "@/features/incidents/components/incident-error-state";

export function IncidentDetailView({ id }: { id: string }) {
  const query = useQuery({
    queryKey: ["incident", id],
    queryFn: () => getIncident(id),
    retry: (failureCount, error) => {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        return false;
      }
      return failureCount < 3;
    },
  });

  if (query.isLoading) {
    return <IncidentDetailSkeleton />;
  }

  if (axios.isAxiosError(query.error) && query.error.response?.status === 404) {
    notFound();
  }

  if (query.isError || !query.data) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <IncidentErrorState
          onRetry={() => query.refetch()}
          isRetrying={query.isFetching}
        />
      </div>
    );
  }

  const incident = mapIncidentResponseToDetail(query.data);

  return (
    <>
      <IncidentHeader
        id={incident.id}
        displayId={incident.displayId}
        title={incident.title}
        severity={incident.severity}
        status={incident.status}
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
        <div className="flex min-w-0 flex-col gap-6 md:col-span-8">
          <IncidentOverview incident={incident} />
          <IncidentTimeline events={incident.timelineEvents} />
          <IncidentComments incidentId={incident.id} />
        </div>

        <div className="flex min-w-0 flex-col gap-6 md:col-span-4">
          <IncidentDetailsCard incident={incident} />
          <IncidentLifecycle incident={incident} />
        </div>
      </div>
    </>
  );
}
