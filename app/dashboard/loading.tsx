import { Skeleton } from "@/components/ui/skeleton";

const metricSkeletonWidths = [
  { label: "w-12", value: "w-24" },
  { label: "w-16", value: "w-32" },
  { label: "w-20", value: "w-28" },
  { label: "w-14", value: "w-16" },
];

const rowSkeletonWidths = ["w-48", "w-56", "w-40", "w-52", "w-36"];

const severitySkeletonWidths = [
  { label: "w-16", bar: "w-3/4" },
  { label: "w-12", bar: "w-1/2" },
  { label: "w-20", bar: "w-1/4" },
  { label: "w-10", bar: "w-[10%]" },
];

export default function DashboardLoading() {
  return (
    <div className="mx-auto max-w-[1440px] space-y-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {metricSkeletonWidths.map((widths, index) => (
          <div key={index} className="rounded-lg border border-border bg-card p-4">
            <Skeleton className={`mb-4 h-4 ${widths.label}`} />
            <Skeleton className={`h-8 ${widths.value}`} />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[65%_35%]">
        <section className="overflow-hidden rounded-lg border border-border bg-card">
          <div className="flex items-center justify-between border-b border-border px-4 py-4">
            <h3 className="font-semibold text-foreground">Recent Incidents</h3>
            <Skeleton className="h-4 w-20" />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead className="border-b border-border bg-muted/50">
                <tr>
                  <th className="px-4 py-3 text-[11px] font-semibold uppercase text-muted-foreground">
                    ID
                  </th>
                  <th className="px-4 py-3 text-[11px] font-semibold uppercase text-muted-foreground">
                    Title
                  </th>
                  <th className="px-4 py-3 text-[11px] font-semibold uppercase text-muted-foreground">
                    Status
                  </th>
                  <th className="px-4 py-3 text-right text-[11px] font-semibold uppercase text-muted-foreground">
                    Time
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {rowSkeletonWidths.map((width, index) => (
                  <tr key={index}>
                    <td className="px-4 py-4">
                      <Skeleton className="h-4 w-12" />
                    </td>
                    <td className="px-4 py-4">
                      <Skeleton className={`h-4 ${width}`} />
                    </td>
                    <td className="px-4 py-4">
                      <Skeleton className="h-6 w-16 rounded-full" />
                    </td>
                    <td className="flex justify-end px-4 py-4">
                      <Skeleton className="h-4 w-16" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-6 rounded-lg border border-border bg-card p-6">
          <h3 className="font-semibold text-foreground">
            Severity Distribution
          </h3>
          <div className="space-y-4">
            {severitySkeletonWidths.map((widths, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <Skeleton className={`h-4 ${widths.label}`} />
                  <Skeleton className="h-4 w-4" />
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                  <Skeleton className={`h-full ${widths.bar} rounded-full`} />
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-border pt-4">
            <Skeleton className="h-12 w-full" />
          </div>
        </section>
      </div>

      <div className="flex w-full items-center justify-between rounded-lg border border-border bg-card p-4 lg:w-[30%]">
        <div className="flex w-full flex-col gap-2">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-6 w-16" />
        </div>
      </div>
    </div>
  );
}
