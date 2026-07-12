import { ServiceDetailView } from "@/features/services/components/service-detail-view";

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="mx-auto max-w-[1440px]">
      <ServiceDetailView id={id} />
    </div>
  );
}
