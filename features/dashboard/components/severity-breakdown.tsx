const severityBars = [
  { label: "Critical", count: 1, percent: 25, barClassName: "bg-destructive" },
  { label: "High", count: 2, percent: 50, barClassName: "bg-orange-500" },
  { label: "Medium", count: 1, percent: 25, barClassName: "bg-amber-500" },
  { label: "Low", count: 0, percent: 0, barClassName: "bg-muted-foreground/30" },
];

export function SeverityBreakdown() {
  return (
    <div className="flex flex-col rounded-lg border border-border bg-card p-6">
      <h3 className="mb-1 font-semibold text-foreground">
        Active incidents by severity
      </h3>
      <p className="mb-6 text-xs text-muted-foreground">4 active incidents</p>

      <div className="flex flex-col gap-8">
        {severityBars.map((bar) => (
          <div key={bar.label} className="space-y-2">
            <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <span>{bar.label}</span>
              <span className="text-foreground">{bar.count}</span>
            </div>
            <div className="h-4 overflow-hidden rounded-full bg-muted">
              <div
                className={`h-full rounded-full ${bar.barClassName}`}
                style={{ width: `${bar.percent}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
