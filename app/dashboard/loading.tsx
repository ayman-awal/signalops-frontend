import { DashboardSkeleton } from "@/features/dashboard/components/dashboard-skeleton";

export default function DashboardLoading() {
  return (
    <div className="mx-auto max-w-[1440px] space-y-6">
      <DashboardSkeleton />
    </div>
  );
}
