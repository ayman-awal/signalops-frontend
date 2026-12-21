import { AuthGuard } from "@/components/auth/auth-guard";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";

export function AppShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex min-h-screen min-w-0 flex-1 flex-col md:ml-60">
          <Topbar title={title} />
          <main className="min-w-0 flex-1 bg-background px-4 pb-8 pt-[88px] md:px-8 md:pb-12 md:pt-24 lg:px-10">
            {children}
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
