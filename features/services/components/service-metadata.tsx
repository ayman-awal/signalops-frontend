import { formatEnumLabel } from "@/lib/format";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ServiceDetail } from "@/features/services/types/service";

export function ServiceMetadata({ service }: { service: ServiceDetail }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2>Service metadata</h2>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          <li className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">
              Environment
            </span>
            <span className="text-sm text-foreground">
              {formatEnumLabel(service.environment)}
            </span>
          </li>
          <li className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">
              Created
            </span>
            <span className="text-sm text-foreground">{service.createdAt}</span>
          </li>
          <li className="flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">
              Updated
            </span>
            <span className="text-sm text-foreground">{service.updatedAt}</span>
          </li>
        </ul>
      </CardContent>
    </Card>
  );
}
