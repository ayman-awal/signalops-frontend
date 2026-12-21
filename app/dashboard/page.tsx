import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/page-header";

import { DashboardOverview } from "@/features/dashboard/components/dashboard-overview";

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-[1440px] space-y-6">
      <PageHeader
        title="Dashboard"
        description="Current operational overview across monitored services."
        action={
          <Button
            render={<Link href="/incidents" />}
            nativeButton={false}
            variant="outline"
            size="lg"
          >
            View all incidents
          </Button>
        }
      />

      <DashboardOverview />
    </div>
  );
}
