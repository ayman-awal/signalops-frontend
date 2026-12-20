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
      <Activity className="size-5" aria-hidden="true" strokeWidth={2} />
      <span className="text-[17px] font-semibold tracking-tight">
        SignalOps
      </span>
    </Link>
  );
}
