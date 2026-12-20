import { formatDisplayName } from "@/lib/auth/format-user";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Bell,
  CirclePlus,
  Check,
  Search,
  CheckCircle2,
  MessageSquare,
  ArrowRightLeft,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
import type {
  TimelineEvent,
  TimelineEventType,
} from "@/features/incidents/types/incident";

const eventStyles: Record<
  TimelineEventType,
  { icon: LucideIcon; ringClassName: string; iconClassName: string }
> = {
  ALERT_RECEIVED: {
    icon: Bell,
    ringClassName: "bg-destructive/20 border-destructive",
    iconClassName: "text-destructive",
  },
  INCIDENT_CREATED: {
    icon: CirclePlus,
    ringClassName: "bg-destructive/20 border-destructive",
    iconClassName: "text-destructive",
  },
  STATUS_CHANGED: {
    icon: ArrowRightLeft,
    ringClassName: "bg-muted border-border",
    iconClassName: "text-muted-foreground",
  },
  ACKNOWLEDGED: {
    icon: Check,
    ringClassName: "bg-muted border-border",
    iconClassName: "text-muted-foreground",
  },
  INVESTIGATION_STARTED: {
    icon: Search,
    ringClassName: "bg-primary/20 border-primary",
    iconClassName: "text-primary",
  },
  RESOLVED: {
    icon: CheckCircle2,
    ringClassName: "bg-emerald-100 border-emerald-600",
    iconClassName: "text-emerald-600",
  },
  COMMENT_ADDED: {
    icon: MessageSquare,
    ringClassName: "bg-muted border-border",
    iconClassName: "text-muted-foreground",
  },
};

// STATUS_CHANGED events duplicate a more specific event (e.g. ACKNOWLEDGED
// also gets a STATUS_CHANGED entry) — only render the specific ones.
const VISIBLE_EVENT_TYPES = new Set<TimelineEventType>([
  "ALERT_RECEIVED",
  "INCIDENT_CREATED",
  "ACKNOWLEDGED",
  "INVESTIGATION_STARTED",
  "RESOLVED",
  "COMMENT_ADDED",
]);

export function IncidentTimeline({ events }: { events: TimelineEvent[] }) {
  const visibleEvents = events.filter((event) =>
    VISIBLE_EVENT_TYPES.has(event.type),
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2>Timeline</h2>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative space-y-8 border-l-2 border-border pl-6">
          {visibleEvents.map((event) => {
            const style = eventStyles[event.type];
            return (
              <div key={event.id} className="relative">
                <div
                  className={cn(
                    "absolute -left-[31px] top-1 flex size-4 items-center justify-center rounded-full border-2",
                    style.ringClassName,
                  )}
                >
                  <style.icon
                    className={cn("size-[10px]", style.iconClassName)}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <p className="text-foreground">{event.message}</p>
                  <span className="font-mono text-xs text-muted-foreground">
                    {event.actorName
                      ? `by ${formatDisplayName(event.actorName)} · ${event.timestamp}`
                      : `System · ${event.timestamp}`}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
