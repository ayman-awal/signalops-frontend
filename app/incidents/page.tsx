import { AppShell } from "@/components/layout/app-shell";
import { IncidentsView } from "@/features/incidents/components/incidents-view";

export default function IncidentsPage() {
  return (
    <AppShell title="Incidents">
      <div className="mx-auto max-w-[1440px] space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Incidents
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            View and manage operational incidents across monitored services.
          </p>
        </div>

        <IncidentsView />
      </div>
    </AppShell>
  );
}
