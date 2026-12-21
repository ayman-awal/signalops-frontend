import { Badge } from "@/components/ui/badge";
import type { Environment } from "@/features/services/types/service";
import { formatEnumLabel } from "@/lib/format";

const environmentStyles: Record<Environment, string> = {
  PRODUCTION: "bg-destructive/10 text-destructive dark:bg-destructive/20",
  STAGING: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
};

export function EnvironmentBadge({
  environment,
}: {
  environment: Environment;
}) {
  return (
    <Badge variant="secondary" className={environmentStyles[environment]}>
      {formatEnumLabel(environment)}
    </Badge>
  );
}
