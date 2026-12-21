import Link from "next/link";
import { Activity } from "lucide-react";

import { cn } from "@/lib/utils";

export function Brand({
  href = "/dashboard",
  className,
}: {
  href?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex w-fit items-center gap-2.5 rounded-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      <span className="flex size-8 items-center justify-center rounded-lg border border-primary/15 bg-primary/5 text-primary">
        <Activity className="size-[18px]" aria-hidden="true" strokeWidth={2} />
      </span>
      <span className="text-[17px] font-semibold tracking-tight">
        SignalOps
      </span>
    </Link>
  );
}
