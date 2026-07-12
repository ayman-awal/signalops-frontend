import { AuthGuard } from "@/components/auth/auth-guard";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { IncidentDetailView } from "@/features/incidents/components/incident-detail-view";

export default async function IncidentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <AuthGuard>
      <div className="flex min-h-screen">
        <Sidebar />

        <div className="flex min-h-screen flex-1 flex-col md:ml-60">
          <Topbar title="Incidents" />

          <main className="flex-1 overflow-auto bg-background p-6 pt-[88px]">
            <div className="mx-auto max-w-[1440px] space-y-6">
              <IncidentDetailView id={id} />
            </div>
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
