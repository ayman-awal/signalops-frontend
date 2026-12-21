import { AppShell } from "@/components/layout/app-shell";
import { PageHeader } from "@/components/page-header";
import { AddServiceModal } from "@/features/services/components/add-service-modal";
import { ServicesView } from "@/features/services/components/services-view";

export default function ServicesPage() {
  return (
    <AppShell title="Services">
      <div className="mx-auto max-w-[1440px] space-y-6">
        <PageHeader
          title="Monitored Services"
          description="Manage applications and systems that send alerts to SignalOps."
          action={<AddServiceModal />}
        />

        <ServicesView />
      </div>
    </AppShell>
  );
}
