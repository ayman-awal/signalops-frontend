import type { IncidentSeverity } from "@/features/dashboard/types/dashboard";

const barConfig: { key: IncidentSeverity; label: string; barClassName: string }[] = [
  { key: "CRITICAL", label: "Critical", barClassName: "bg-destructive" },
  { key: "HIGH", label: "High", barClassName: "bg-orange-500" },
  { key: "MEDIUM", label: "Medium", barClassName: "bg-amber-500" },
  { key: "LOW", label: "Low", barClassName: "bg-muted-foreground/30" },
];

export function SeverityBreakdown({
  counts,
}: {
  counts: Record<IncidentSeverity, number>;
}) {
  const total =
    counts.CRITICAL + counts.HIGH + counts.MEDIUM + counts.LOW;

  return (
    <div className="flex flex-col rounded-lg border border-border bg-card p-6">
      <h3 className="mb-1 font-semibold text-foreground">
        Active incidents by severity
      </h3>
      <p className="mb-6 text-xs text-muted-foreground">
        {total} active incident{total === 1 ? "" : "s"}
      </p>

      <div className="flex flex-col gap-8">
        {barConfig.map((bar) => {
          const count = counts[bar.key];
          const percent = total > 0 ? Math.round((count / total) * 100) : 0;

          return (
            <div key={bar.key} className="space-y-2">
              <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                <span>{bar.label}</span>
                <span className="text-foreground">{count}</span>
              </div>
              <div className="h-4 overflow-hidden rounded-full bg-muted">
                <div
                  className={`h-full rounded-full ${bar.barClassName}`}
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
