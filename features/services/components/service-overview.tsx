import type { ServiceDetail } from "@/features/services/data/mock-service-details";

export function ServiceOverview({ service }: { service: ServiceDetail }) {
  return (
    <section className="rounded-lg border border-border bg-card p-6">
      <h2 className="mb-4 font-semibold text-foreground">Service overview</h2>
      <dl className="grid grid-cols-2 gap-y-6">
        <div>
          <dt className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Service name
          </dt>
          <dd className="font-semibold text-foreground">{service.name}</dd>
        </div>
        <div>
          <dt className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Environment
          </dt>
          <dd className="text-foreground">{service.environment}</dd>
        </div>
        <div className="col-span-2">
          <dt className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Description
          </dt>
          <dd className="text-foreground">{service.description}</dd>
        </div>
        <div>
          <dt className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Created
          </dt>
          <dd className="text-foreground">{service.createdAt}</dd>
        </div>
        <div>
          <dt className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Last updated
          </dt>
          <dd className="text-foreground">{service.updatedAt}</dd>
        </div>
      </dl>
    </section>
  );
}
