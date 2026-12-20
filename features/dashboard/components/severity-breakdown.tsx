import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { IncidentSeverity } from "@/features/dashboard/types/dashboard";

const barConfig: {
  key: IncidentSeverity;
  label: string;
  barClassName: string;
}[] = [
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
  const total = counts.CRITICAL + counts.HIGH + counts.MEDIUM + counts.LOW;

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2>Active incidents by severity</h2>
        </CardTitle>
        <CardDescription>
          {total} active incident{total === 1 ? "" : "s"}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {barConfig.map((bar) => {
          const count = counts[bar.key];
          const percent = total > 0 ? Math.round((count / total) * 100) : 0;

          return (
            <div key={bar.key} className="space-y-2">
              <div className="flex justify-between text-xs font-medium text-muted-foreground">
                <span>{bar.label}</span>
                <span className="text-foreground">{count}</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                <div
                  className={`h-full rounded-full ${bar.barClassName}`}
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
