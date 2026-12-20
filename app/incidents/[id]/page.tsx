import { AppShell } from "@/components/layout/app-shell";
import { IncidentDetailView } from "@/features/incidents/components/incident-detail-view";

export default async function IncidentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <AppShell title="Incidents">
      <div className="mx-auto max-w-[1440px] space-y-6">
        <IncidentDetailView id={id} />
      </div>
    </AppShell>
  );
}
