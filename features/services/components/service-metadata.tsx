import type { ServiceDetail } from "@/features/services/data/mock-service-details";

export function ServiceMetadata({ service }: { service: ServiceDetail }) {
  return (
    <section className="rounded-lg border border-border bg-card p-6">
      <h2 className="mb-4 font-semibold text-foreground">
        Service metadata
      </h2>
      <ul className="space-y-4">
        <li className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Environment
          </span>
          <span className="text-sm text-foreground">
            {service.environment}
          </span>
        </li>
        <li className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Created
          </span>
          <span className="text-sm text-foreground">{service.createdAt}</span>
        </li>
        <li className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Updated
          </span>
          <span className="text-sm text-foreground">{service.updatedAt}</span>
        </li>
      </ul>
    </section>
  );
}
