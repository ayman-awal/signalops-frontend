import { AuthGuard } from "@/components/auth/auth-guard";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { IncidentsSummary } from "@/features/incidents/components/incidents-summary";
import { IncidentsTable } from "@/features/incidents/components/incidents-table";

export default function IncidentsPage() {
  return (
    <AuthGuard>
      <div className="flex min-h-screen">
        <Sidebar />

        <div className="flex min-h-screen flex-1 flex-col md:ml-60">
          <Topbar title="Incidents" />

          <main className="flex-1 overflow-auto bg-background p-6 pt-[88px]">
            <div className="mx-auto max-w-[1440px] space-y-6">
              <div>
                <h1 className="text-[32px] font-semibold leading-tight text-foreground">
                  Incidents
                </h1>
                <p className="mt-1 text-muted-foreground">
                  View and manage operational incidents across monitored
                  services.
                </p>
              </div>

              <IncidentsSummary />
              <IncidentsTable />
            </div>
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
