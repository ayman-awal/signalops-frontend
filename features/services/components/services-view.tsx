"use client";

import { useQuery } from "@tanstack/react-query";

import { getServices } from "@/features/services/api/services-api";
import { mapServiceResponseToListItem } from "@/features/services/lib/map-service";
import { ServicesTable } from "@/features/services/components/services-table";
import { ServicesListSkeleton } from "@/features/services/components/services-list-skeleton";
import { ServiceErrorState } from "@/features/services/components/service-error-state";

export function ServicesView() {
  const query = useQuery({
    queryKey: ["services"],
    queryFn: getServices,
  });

  if (query.isLoading) {
    return <ServicesListSkeleton />;
  }

  if (query.isError || !query.data) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <ServiceErrorState
          onRetry={() => query.refetch()}
          isRetrying={query.isFetching}
          title="Unable to load services."
          message="We couldn't retrieve the monitored services list."
        />
      </div>
    );
  }

  const services = query.data.map(mapServiceResponseToListItem);

  return <ServicesTable services={services} />;
}
