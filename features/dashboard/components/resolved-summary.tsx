import { CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function ResolvedSummary({ count }: { count: number }) {
  return (
    <Card>
      <CardContent className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium">Resolved incidents</p>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-semibold tracking-tight tabular-nums">
              {count}
            </span>
            <span className="text-xs text-muted-foreground">
              Total incidents resolved
            </span>
          </div>
        </div>
        <CheckCircle2
          className="size-4 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />
      </CardContent>
    </Card>
  );
}
