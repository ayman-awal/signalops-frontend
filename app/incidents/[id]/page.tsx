import { notFound } from "next/navigation";

import { AuthGuard } from "@/components/auth/auth-guard";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { getIncidentDetail } from "@/features/incidents/data/mock-incident-details";
import { IncidentHeader } from "@/features/incidents/components/incident-header";
import { IncidentOverview } from "@/features/incidents/components/incident-overview";
import { IncidentTimeline } from "@/features/incidents/components/incident-timeline";
import { IncidentComments } from "@/features/incidents/components/incident-comments";
import { IncidentDetailsCard } from "@/features/incidents/components/incident-details-card";
import { IncidentLifecycle } from "@/features/incidents/components/incident-lifecycle";

export default async function IncidentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const incident = getIncidentDetail(id);

  if (!incident) {
    notFound();
  }

  return (
    <AuthGuard>
      <div className="flex min-h-screen">
        <Sidebar />

        <div className="flex min-h-screen flex-1 flex-col md:ml-60">
          <Topbar title="Incidents" />

          <main className="flex-1 overflow-auto bg-background p-6 pt-[88px]">
            <div className="mx-auto max-w-[1440px] space-y-6">
              <IncidentHeader
                id={incident.id}
                displayId={incident.displayId}
                title={incident.title}
                severity={incident.severity}
                status={incident.status}
              />

              <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
                <div className="flex flex-col gap-6 md:col-span-8">
                  <IncidentOverview incident={incident} />
                  <IncidentTimeline events={incident.timelineEvents} />
                  <IncidentComments comments={incident.comments} />
                </div>

                <div className="flex flex-col gap-6 md:col-span-4">
                  <IncidentDetailsCard incident={incident} />
                  <IncidentLifecycle status={incident.status} />
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
