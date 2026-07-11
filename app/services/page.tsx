import { AuthGuard } from "@/components/auth/auth-guard";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { AddServiceModal } from "@/features/services/components/add-service-modal";
import { ServicesTable } from "@/features/services/components/services-table";

export default function ServicesPage() {
  return (
    <AuthGuard>
      <div className="flex min-h-screen">
        <Sidebar />

        <div className="flex min-h-screen flex-1 flex-col md:ml-60">
          <Topbar title="Services" />

          <main className="flex-1 overflow-auto bg-background p-6 pt-[88px]">
            <div className="mx-auto max-w-[1440px] space-y-6">
              <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
                <div>
                  <h1 className="text-[32px] font-semibold leading-tight text-foreground">
                    Monitored Services
                  </h1>
                  <p className="mt-1 text-muted-foreground">
                    Manage applications and systems that send alerts to
                    SignalOps.
                  </p>
                </div>
                <AddServiceModal />
              </div>

              <ServicesTable />
            </div>
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
