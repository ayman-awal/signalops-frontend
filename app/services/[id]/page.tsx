import { notFound } from "next/navigation";

import { getServiceDetail } from "@/features/services/data/mock-service-details";
import { ServiceHeader } from "@/features/services/components/service-header";
import { ServiceOverview } from "@/features/services/components/service-overview";
import { WebhookSetup } from "@/features/services/components/webhook-setup";
import { WebhookCredentials } from "@/features/services/components/webhook-credentials";
import { ServiceMetadata } from "@/features/services/components/service-metadata";

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const service = getServiceDetail(id);

  if (!service) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-[1440px]">
      <ServiceHeader service={service} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[65fr_35fr]">
        <div className="flex flex-col gap-6">
          <ServiceOverview service={service} />
          <WebhookSetup webhookUrl={service.webhookUrl} />
        </div>

        <div className="flex flex-col gap-6">
          <WebhookCredentials
            webhookUrl={service.webhookUrl}
            webhookSecret={service.webhookSecret}
          />
          <ServiceMetadata service={service} />
        </div>
      </div>
    </div>
  );
}
