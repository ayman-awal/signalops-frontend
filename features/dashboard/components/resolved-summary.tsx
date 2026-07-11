import { CheckCircle2 } from "lucide-react";

export function ResolvedSummary({ count }: { count: number }) {
  return (
    <div className="flex w-full items-center justify-between rounded-lg border border-border bg-card p-4 lg:w-[30%]">
      <div className="flex flex-col gap-1">
        <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          Resolved incidents
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-xl font-bold text-foreground">{count}</span>
          <span className="text-[11px] text-muted-foreground">
            Total incidents resolved
          </span>
        </div>
      </div>
      <CheckCircle2 className="size-5 text-primary opacity-60" />
    </div>
  );
}
