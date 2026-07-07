import Link from "next/link";
import { Server, AlertTriangle, Siren, Clock } from "lucide-react";

import { MetricCard } from "@/features/dashboard/components/metric-card";
import { RecentIncidentsTable } from "@/features/dashboard/components/recent-incidents-table";
import { SeverityBreakdown } from "@/features/dashboard/components/severity-breakdown";
import { ResolvedSummary } from "@/features/dashboard/components/resolved-summary";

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

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          label="Services Monitored"
          value={5}
          description="Registered services"
          icon={Server}
        />
        <MetricCard
          label="Active Incidents"
          value={3}
          description="Not yet resolved"
          icon={AlertTriangle}
        />
        <MetricCard
          label="Critical Incidents"
          value={1}
          description="Active critical severity"
          icon={Siren}
          valueClassName="text-destructive"
        />
        <MetricCard
          label="Average MTTR"
          value={
            <>
              34{" "}
              <span className="text-xl font-normal text-muted-foreground">
                min
              </span>
            </>
          }
          description="Resolved incidents only"
          icon={Clock}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[65%_35%]">
        <RecentIncidentsTable />
        <SeverityBreakdown />
      </div>

      <ResolvedSummary />
    </div>
  );
}
