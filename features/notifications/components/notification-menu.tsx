"use client";

import Link from "next/link";
import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useIncidentNotifications } from "@/features/notifications/components/incident-notifications-provider";
import { notificationTitle } from "@/features/notifications/lib/incident-events";

export function NotificationMenu() {
  const { items, status, markRead, markAllRead, reconnect } =
    useIncidentNotifications();
  const unread = items.filter((item) => !item.read).length;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="ghost" size="icon" />}
        className="relative text-muted-foreground"
        aria-label={
          unread ? `Notifications, ${unread} unread` : "Notifications"
        }
        title={
          status === "unavailable"
            ? "Live updates unavailable"
            : "Incident notifications"
        }
      >
        <Bell className="size-4" />
        {unread > 0 ? (
          <span className="absolute -right-1 -top-1 flex min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-medium text-primary-foreground">
            {unread}
          </span>
        ) : (
          status === "unavailable" && (
            <span
              className="absolute right-0 top-0 size-2 rounded-full bg-amber-500"
              aria-hidden="true"
            />
          )
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="w-80 max-w-[calc(100vw-2rem)]"
      >
        <DropdownMenuGroup>
          <DropdownMenuLabel className="px-3 py-2 text-sm font-medium text-foreground">
            Notifications
          </DropdownMenuLabel>
          <p className="px-3 pb-2 text-xs text-muted-foreground" role="status">
            {status === "connected"
              ? "Live updates connected"
              : status === "connecting"
                ? "Connecting live updates…"
                : "Live updates unavailable. Check the backend WebSocket connection."}
          </p>
          {status === "unavailable" && (
            <DropdownMenuItem onClick={reconnect}>Reconnect</DropdownMenuItem>
          )}
          <DropdownMenuSeparator />
          {items.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-muted-foreground">
              No incident notifications yet.
            </p>
          ) : (
            <div className="max-h-80 overflow-y-auto">
              {items.map((item) => (
                <DropdownMenuItem
                  key={item.event.eventId}
                  render={<Link href={`/incidents/${item.event.incidentId}`} />}
                  onClick={() => markRead(item.event.eventId)}
                  className="items-start gap-2 px-3 py-3"
                >
                  <span
                    className={`mt-1.5 size-1.5 shrink-0 rounded-full ${item.read ? "bg-transparent" : "bg-primary"}`}
                    aria-hidden="true"
                  />
                  <span className="min-w-0">
                    <span className="block text-sm font-medium">
                      {notificationTitle(item.event)}
                    </span>
                    <span className="mt-1 block truncate text-xs text-muted-foreground">
                      {item.serviceName} · Incident #{item.event.incidentId}
                    </span>
                    <span className="mt-1 block text-[11px] text-muted-foreground">
                      {new Date(item.event.occurredAt).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </span>
                </DropdownMenuItem>
              ))}
            </div>
          )}
          <DropdownMenuSeparator />
          <DropdownMenuItem disabled={unread === 0} onClick={markAllRead}>
            Mark all as read
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
