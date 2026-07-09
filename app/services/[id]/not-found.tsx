import Link from "next/link";
import { Server } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";

export default function ServiceNotFound() {
  return (
    <div className="mx-auto max-w-[1440px]">
      <div className="flex max-w-md flex-col items-start gap-3 rounded-lg border border-border bg-card p-8">
        <div className="flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <Server className="size-5" />
        </div>
        <h2 className="font-semibold text-foreground">Service not found</h2>
        <p className="text-sm text-muted-foreground">
          The monitored service may have been removed or the link is
          invalid.
        </p>
        <Link href="/services" className={buttonVariants({ className: "mt-2" })}>
          Back to services
        </Link>
      </div>
    </div>
  );
}
