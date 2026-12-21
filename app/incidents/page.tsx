import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/page-header";
import { IncidentsView } from "@/features/incidents/components/incidents-view";

export default function IncidentsPage() {
  return (
    <AppShell title="Incidents">
      <div className="mx-auto max-w-[1440px] space-y-6">
        <PageHeader
          title="Incidents"
          description="View and manage operational incidents across monitored services."
        />

        <IncidentsView />
      </div>
    </AppShell>
  );
}
