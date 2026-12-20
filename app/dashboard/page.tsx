import Link from "next/link";
import { Button } from "@/components/ui/button";

import { DashboardOverview } from "@/features/dashboard/components/dashboard-overview";

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-[1440px] space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Current operational overview across monitored services.
          </p>
        </div>
        <Button
          render={<Link href="/incidents" />}
          nativeButton={false}
          variant="outline"
        >
          View all incidents
        </Button>
      </div>

      <DashboardOverview />
    </div>
  );
}
