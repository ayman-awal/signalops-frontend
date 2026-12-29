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
      <div className="flex h-dvh">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <Topbar title={title} />
          <main className="min-h-0 flex-1 overflow-auto bg-background px-4 pt-6 pb-8 [overflow-wrap:anywhere] md:px-8 md:pt-8 md:pb-12 lg:px-10">
            {children}
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
