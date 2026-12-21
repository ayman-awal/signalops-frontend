"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { Client, type StompSubscription } from "@stomp/stompjs";
import { useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { BellRing, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getServices } from "@/features/services/api/services-api";
import { clearSession, getToken } from "@/lib/auth/token";
import { useToken } from "@/lib/auth/use-token";
import {
  notificationTitle,
  parseIncidentEvent,
  websocketUrl,
  type IncidentNotificationEvent,
} from "@/features/notifications/lib/incident-events";

export interface IncidentNotification {
  event: IncidentNotificationEvent;
  serviceName: string;
  read: boolean;
}
type ConnectionStatus = "connecting" | "connected" | "unavailable";
interface NotificationsContextValue {
  items: IncidentNotification[];
  status: ConnectionStatus;
  markRead: (id: string) => void;
  markAllRead: () => void;
  reconnect: () => void;
}
const Context = createContext<NotificationsContextValue>({
  items: [],
  status: "connecting",
  markRead: () => {},
  markAllRead: () => {},
  reconnect: () => {},
});
export const useIncidentNotifications = () => useContext(Context);

export function IncidentNotificationsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const token = useToken();
  return token ? (
    <ActiveNotifications token={token}>{children}</ActiveNotifications>
  ) : (
    <Context.Provider
      value={{
        items: [],
        status: "unavailable",
        markRead: () => {},
        markAllRead: () => {},
        reconnect: () => {},
      }}
    >
      {children}
    </Context.Provider>
  );
}

function ActiveNotifications({
  token,
  children,
}: {
  token: string;
  children: React.ReactNode;
}) {
  const queryClient = useQueryClient();
  const [feed, setFeed] = useState<{
    owner: string;
    items: IncidentNotification[];
  }>({ owner: token, items: [] });
  const [connection, setConnection] = useState<{
    owner: string;
    status: ConnectionStatus;
  }>({ owner: token, status: "connecting" });
  const [banner, setBanner] = useState<{
    owner: string;
    item: IncidentNotification;
  } | null>(null);
  const [attempt, setAttempt] = useState(0);
  const seen = useRef<{ owner: string; ids: Set<string> }>({
    owner: token,
    ids: new Set(),
  });
  const items = feed.owner === token ? feed.items : [];
  const visibleBanner = banner?.owner === token ? banner.item : null;

  useEffect(() => {
    let active = true;
    let refreshing = false;
    let names = new Map<number, string>();
    const subscriptions = new Map<number, StompSubscription>();
    if (seen.current.owner !== token)
      seen.current = { owner: token, ids: new Set() };
    const current = () => active && getToken() === token;
    const status = (value: ConnectionStatus) => {
      if (current()) setConnection({ owner: token, status: value });
    };
    const synchronize = () => {
      for (const root of [
        "incidents",
        "incident",
        "incident-comments",
        "dashboard-summary",
        "services",
        "service",
      ]) {
        void queryClient.invalidateQueries({ queryKey: [root] });
      }
    };
    const receive = (body: string, serviceId: number) => {
      if (!current() || !names.has(serviceId)) return;
      const event = parseIncidentEvent(body);
      if (
        !event ||
        event.serviceId !== serviceId ||
        seen.current.ids.has(event.eventId)
      )
        return;
      seen.current.ids.add(event.eventId);
      if (seen.current.ids.size > 1000)
        seen.current.ids.delete(seen.current.ids.values().next().value!);
      const item = { event, serviceName: names.get(serviceId)!, read: false };
      setFeed((previous) => ({
        owner: token,
        items: [
          item,
          ...(previous.owner === token ? previous.items : []),
        ].slice(0, 50),
      }));
      setBanner({ owner: token, item });
      synchronize();
    };
    let client: Client;
    try {
      const endpoint = websocketUrl(
        process.env.NEXT_PUBLIC_API_BASE_URL,
        process.env.NEXT_PUBLIC_WS_URL,
        window.location.origin,
      );
      client = new Client({
        webSocketFactory: () => new WebSocket(endpoint, "v12.stomp"),
        connectHeaders: { Authorization: `Bearer ${token}` },
        reconnectDelay: 5000,
        connectionTimeout: 10000,
        heartbeatIncoming: 10000,
        heartbeatOutgoing: 10000,
        debug: () => {},
        logRawCommunication: false,
      });
    } catch {
      // Report configuration failures asynchronously, like connection failures.
      queueMicrotask(() => status("unavailable"));
      return () => {
        active = false;
      };
    }
    async function refreshServices() {
      if (refreshing || !current() || !client.connected) return;
      refreshing = true;
      try {
        const services = await getServices();
        if (!current() || !client.connected) return;
        names = new Map(
          services
            .filter(
              (service) => Number.isSafeInteger(service.id) && service.id > 0,
            )
            .map((service) => [service.id, service.name]),
        );
        for (const [id, subscription] of subscriptions) {
          if (!names.has(id)) {
            subscription.unsubscribe();
            subscriptions.delete(id);
          }
        }
        setFeed((previous) => ({
          owner: token,
          items:
            previous.owner === token
              ? previous.items.filter((item) => names.has(item.event.serviceId))
              : [],
        }));
        setBanner((previous) =>
          previous?.owner === token && names.has(previous.item.event.serviceId)
            ? previous
            : null,
        );
        for (const id of names.keys()) {
          if (!subscriptions.has(id))
            subscriptions.set(
              id,
              client.subscribe(`/topic/services/${id}/incidents`, (message) =>
                receive(message.body, id),
              ),
            );
        }
        status("connected");
      } catch {
        if (!current()) return;
        for (const subscription of subscriptions.values())
          if (client.connected) subscription.unsubscribe();
        subscriptions.clear();
        names.clear();
        setFeed({ owner: token, items: [] });
        setBanner(null);
        status("unavailable");
      } finally {
        refreshing = false;
      }
    }
    client.beforeConnect = async () => {
      if (!current()) {
        await client.deactivate();
        return;
      }
      client.connectHeaders = { Authorization: `Bearer ${token}` };
    };
    client.onConnect = () => {
      subscriptions.clear();
      synchronize();
      void refreshServices();
    };
    client.onWebSocketClose = () => {
      subscriptions.clear();
      status("unavailable");
    };
    client.onWebSocketError = () => status("unavailable");
    client.onStompError = () => {
      names.clear();
      subscriptions.clear();
      if (current()) {
        setFeed({ owner: token, items: [] });
        setBanner(null);
        status("unavailable");
      }
    };
    client.activate();
    const refresh = window.setInterval(() => void refreshServices(), 30000);
    const expiry = window.setInterval(() => {
      if (active && !getToken()) clearSession();
    }, 5000);
    const stopWatchingServices = queryClient
      .getQueryCache()
      .subscribe((event) => {
        if (event.query.queryKey[0] === "services") void refreshServices();
      });
    window.addEventListener("focus", refreshServices);
    return () => {
      active = false;
      window.clearInterval(refresh);
      window.clearInterval(expiry);
      window.removeEventListener("focus", refreshServices);
      stopWatchingServices();
      void client.deactivate({ force: true });
    };
  }, [token, attempt, queryClient]);

  function markRead(id: string) {
    setFeed((previous) => ({
      ...previous,
      items: previous.items.map((item) =>
        item.event.eventId === id ? { ...item, read: true } : item,
      ),
    }));
    setBanner((previous) =>
      previous?.item.event.eventId === id ? null : previous,
    );
  }
  return (
    <Context.Provider
      value={{
        items,
        status: connection.owner === token ? connection.status : "connecting",
        markRead,
        markAllRead: () =>
          setFeed((previous) => ({
            ...previous,
            items: previous.items.map((item) => ({ ...item, read: true })),
          })),
        reconnect: () => setAttempt((value) => value + 1),
      }}
    >
      {children}
      {visibleBanner && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 right-4 z-50 w-[calc(100vw-2rem)] max-w-sm rounded-xl border border-border bg-popover p-4 text-popover-foreground shadow-lg"
        >
          <div className="flex items-start gap-3">
            <BellRing
              className="mt-0.5 size-4 shrink-0 text-primary"
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium">
                {notificationTitle(visibleBanner.event)}
              </p>
              <p className="mt-1 truncate text-xs text-muted-foreground">
                {visibleBanner.serviceName} · Incident #
                {visibleBanner.event.incidentId}
              </p>
              <Link
                href={`/incidents/${visibleBanner.event.incidentId}`}
                onClick={() => markRead(visibleBanner.event.eventId)}
                className="mt-3 inline-block text-xs font-medium text-primary underline underline-offset-4"
              >
                View incident
              </Link>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Dismiss notification"
              onClick={() => setBanner(null)}
            >
              <X className="size-4" />
            </Button>
          </div>
        </div>
      )}
    </Context.Provider>
  );
}
