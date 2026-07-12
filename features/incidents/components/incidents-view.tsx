"use client";

import { useQuery } from "@tanstack/react-query";

import { getIncidents } from "@/features/incidents/api/incidents-api";
import { mapIncidentResponseToListItem } from "@/features/incidents/lib/map-incident";
import { IncidentsSummary } from "@/features/incidents/components/incidents-summary";
import { IncidentsTable } from "@/features/incidents/components/incidents-table";
import { IncidentsListSkeleton } from "@/features/incidents/components/incidents-list-skeleton";
import { IncidentErrorState } from "@/features/incidents/components/incident-error-state";

export function IncidentsView() {
  const query = useQuery({
    queryKey: ["incidents"],
    queryFn: getIncidents,
  });

  if (query.isLoading) {
    return <IncidentsListSkeleton />;
  }

  if (query.isError || !query.data) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <IncidentErrorState
          onRetry={() => query.refetch()}
          isRetrying={query.isFetching}
          title="Unable to load incidents."
          message="We couldn't retrieve the incidents list."
        />
      </div>
    );
  }

  const incidents = query.data.map(mapIncidentResponseToListItem);

  return (
    <>
      <IncidentsSummary incidents={incidents} />
      <IncidentsTable incidents={incidents} />
    </>
  );
}
