"use client";

import { notFound } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

import { getService } from "@/features/services/api/services-api";
import { mapServiceResponseToDetail } from "@/features/services/lib/map-service";
import { ServiceHeader } from "@/features/services/components/service-header";
import { ServiceOverview } from "@/features/services/components/service-overview";
import { WebhookSetup } from "@/features/services/components/webhook-setup";
import { WebhookCredentials } from "@/features/services/components/webhook-credentials";
import { ServiceMetadata } from "@/features/services/components/service-metadata";
import { ServiceDetailSkeleton } from "@/features/services/components/service-detail-skeleton";
import { ServiceErrorState } from "@/features/services/components/service-error-state";

export function ServiceDetailView({ id }: { id: string }) {
  const query = useQuery({
    queryKey: ["service", id],
    queryFn: () => getService(id),
    retry: (failureCount, error) => {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        return false;
      }
      return failureCount < 3;
    },
  });

  if (query.isLoading) {
    return <ServiceDetailSkeleton />;
  }

  if (axios.isAxiosError(query.error) && query.error.response?.status === 404) {
    notFound();
  }

  if (query.isError || !query.data) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <ServiceErrorState
          onRetry={() => query.refetch()}
          isRetrying={query.isFetching}
        />
      </div>
    );
  }

  const service = mapServiceResponseToDetail(query.data);

  return (
    <>
      <ServiceHeader service={service} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[65fr_35fr]">
        <div className="flex min-w-0 flex-col gap-6">
          <ServiceOverview service={service} />
          <WebhookSetup webhookUrl={service.webhookUrl} />
        </div>

        <div className="flex min-w-0 flex-col gap-6">
          <WebhookCredentials
            webhookUrl={service.webhookUrl}
            webhookSecret={service.webhookSecret}
          />
          <ServiceMetadata service={service} />
        </div>
      </div>
    </>
  );
}
