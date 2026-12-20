import { AppShell } from "@/components/layout/app-shell";
import { AddServiceModal } from "@/features/services/components/add-service-modal";
import { ServicesView } from "@/features/services/components/services-view";

export default function ServicesPage() {
  return (
    <AppShell title="Services">
      <div className="mx-auto max-w-[1440px] space-y-6">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">
              Monitored Services
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Manage applications and systems that send alerts to SignalOps.
            </p>
          </div>
          <AddServiceModal />
        </div>

        <ServicesView />
      </div>
    </AppShell>
  );
}
