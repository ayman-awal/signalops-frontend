import { Skeleton } from "@/components/ui/skeleton";

const rowSkeletonWidths = ["w-56", "w-64", "w-48", "w-60", "w-40"];

export function IncidentsListSkeleton() {
  return (
    <>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {[0, 1, 2].map((index) => (
          <div key={index} className="rounded-lg border border-border bg-card p-5">
            <div className="mb-2 flex items-start justify-between">
              <Skeleton className="h-3 w-16" />
              <Skeleton className="size-5 rounded-full" />
            </div>
            <Skeleton className="h-8 w-14" />
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-lg border border-border shadow-sm">
        <div className="flex flex-col items-stretch gap-4 border-b border-border bg-card p-4 md:flex-row md:items-center md:justify-between">
          <Skeleton className="h-9 w-full md:w-96" />
          <div className="flex flex-wrap items-center gap-2">
            {[0, 1, 2, 3].map((index) => (
              <Skeleton key={index} className="h-9 w-28" />
            ))}
          </div>
        </div>

        <div className="bg-card">
          <div className="border-b border-border bg-muted/30 px-4 py-3">
            <Skeleton className="h-3 w-full max-w-3xl" />
          </div>
          <div className="divide-y divide-border">
            {rowSkeletonWidths.map((width, index) => (
              <div key={index} className="flex items-center gap-4 px-4 py-4">
                <div className="flex-1 space-y-2">
                  <Skeleton className={`h-4 ${width}`} />
                  <Skeleton className="h-3 w-16" />
                </div>
                <Skeleton className="h-6 w-16 rounded-full" />
                <Skeleton className="h-6 w-20 rounded-full" />
                <Skeleton className="h-4 w-20" />
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-border bg-card px-4 py-3">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-8 w-24" />
        </div>
      </div>
    </>
  );
}
