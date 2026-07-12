import { Skeleton } from "@/components/ui/skeleton";

const rowSkeletonWidths = ["w-40", "w-32", "w-24", "w-48", "w-28"];

export function ServicesListSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-sm">
      <div className="flex flex-col items-center justify-between gap-4 border-b border-border bg-card p-4 sm:flex-row">
        <Skeleton className="h-9 w-full sm:w-96" />
        <Skeleton className="h-9 w-full sm:w-48" />
      </div>

      <div className="divide-y divide-border">
        {rowSkeletonWidths.map((width, index) => (
          <div key={index} className="flex items-center gap-4 px-4 py-4">
            <Skeleton className="size-8 flex-shrink-0 rounded" />
            <Skeleton className={`h-4 ${width}`} />
            <Skeleton className="h-6 w-20 rounded-full" />
            <Skeleton className="h-4 flex-1" />
            <Skeleton className="h-4 w-20" />
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-border bg-card p-4">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-8 w-24" />
      </div>
    </div>
  );
}
