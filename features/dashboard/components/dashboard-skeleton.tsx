import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";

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

export function DashboardSkeleton() {
  return (
    <>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {metricSkeletonWidths.map((widths, index) => (
          <Card key={index} className="p-4 gap-0">
            <Skeleton className={`mb-4 h-4 ${widths.label}`} />
            <Skeleton className={`h-8 ${widths.value}`} />
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(280px,1fr)]">
        <Card className="py-0 gap-0">
          <div className="flex items-center justify-between border-b border-border px-4 py-4">
            <h3 className="font-semibold text-foreground">Recent Incidents</h3>
            <Skeleton className="h-4 w-20" />
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rowSkeletonWidths.map((width, index) => (
                <TableRow key={index}>
                  <TableCell>
                    <Skeleton className="h-4 w-12" />
                  </TableCell>
                  <TableCell>
                    <Skeleton className={`h-4 ${width}`} />
                  </TableCell>
                  <TableCell>
                    <Skeleton className="h-6 w-16 rounded-full" />
                  </TableCell>
                  <TableCell className="flex justify-end">
                    <Skeleton className="h-4 w-16" />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>

        <div className="flex min-w-0 flex-col gap-6">
          <Card className="space-y-6 p-4 gap-0">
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
          </Card>

          <Card className="flex w-full items-center justify-between p-4 gap-0">
            <div className="flex w-full flex-col gap-2">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-6 w-16" />
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
