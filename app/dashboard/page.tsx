import Link from "next/link";

import { DashboardOverview } from "@/features/dashboard/components/dashboard-overview";

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-[1440px] space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-[32px] font-semibold leading-tight text-foreground">
            Dashboard
          </h2>
          <p className="mt-1 text-muted-foreground">
            Current operational overview across monitored services.
          </p>
        </div>
        <Link
          href="/incidents"
          className="flex h-9 items-center gap-2 rounded-lg border border-border px-4 text-sm text-foreground transition-colors hover:bg-accent"
        >
          View all incidents
        </Link>
      </div>

      <DashboardOverview />
    </div>
  );
}
