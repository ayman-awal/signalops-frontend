import { AuthGuard } from "@/components/auth/auth-guard";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <div className="flex min-h-screen">
        <Sidebar />

        <div className="flex min-h-screen flex-1 flex-col md:ml-60">
          <Topbar title="Dashboard" />

          <main className="flex-1 overflow-auto bg-background p-6 pt-[88px]">
            {children}
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
