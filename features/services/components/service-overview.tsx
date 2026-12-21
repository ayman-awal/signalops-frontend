import { EnvironmentBadge } from "@/features/services/components/environment-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ServiceDetail } from "@/features/services/types/service";

export function ServiceOverview({ service }: { service: ServiceDetail }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2>Service overview</h2>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <dl className="grid grid-cols-2 gap-y-6">
          <div>
            <dt className="mb-1 text-xs font-medium text-muted-foreground">
              Service name
            </dt>
            <dd className="font-semibold text-foreground">{service.name}</dd>
          </div>
          <div>
            <dt className="mb-1 text-xs font-medium text-muted-foreground">
              Environment
            </dt>
            <dd className="text-foreground">
              <EnvironmentBadge environment={service.environment} />
            </dd>
          </div>
          <div className="col-span-2">
            <dt className="mb-1 text-xs font-medium text-muted-foreground">
              Description
            </dt>
            <dd className="text-foreground">{service.description}</dd>
          </div>
          <div>
            <dt className="mb-1 text-xs font-medium text-muted-foreground">
              Created
            </dt>
            <dd className="text-foreground">{service.createdAt}</dd>
          </div>
          <div>
            <dt className="mb-1 text-xs font-medium text-muted-foreground">
              Last updated
            </dt>
            <dd className="text-foreground">{service.updatedAt}</dd>
          </div>
        </dl>
      </CardContent>
    </Card>
  );
}
