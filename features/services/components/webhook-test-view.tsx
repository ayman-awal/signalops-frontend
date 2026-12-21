"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import {
  ArrowLeft,
  CheckCircle2,
  CircleAlert,
  Eye,
  EyeOff,
  Loader2,
  RotateCcw,
  Send,
} from "lucide-react";

import { PageHeader } from "@/components/page-header";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getService } from "@/features/services/api/services-api";
import { getToken } from "@/lib/auth/token";
import { useIncidentNotifications } from "@/features/notifications/components/incident-notifications-provider";
import { EnvironmentBadge } from "@/features/services/components/environment-badge";
import { ServiceErrorState } from "@/features/services/components/service-error-state";
import { ServiceDetailSkeleton } from "@/features/services/components/service-detail-skeleton";
import {
  prepareWebhookDelivery,
  sendWebhookDelivery,
  type WebhookDelivery,
  type WebhookTestResult,
} from "@/features/services/lib/webhook-delivery";
import type { MonitoredServiceResponse } from "@/features/services/types/service";

export function WebhookTestView({ id }: { id: string }) {
  const query = useQuery({
    queryKey: ["service", id],
    queryFn: () => getService(id),
    retry: (count, error) =>
      axios.isAxiosError(error) &&
      [403, 404].includes(error.response?.status ?? 0)
        ? false
        : count < 3,
  });
  if (query.isLoading) return <ServiceDetailSkeleton />;
  if (axios.isAxiosError(query.error) && query.error.response?.status === 404)
    notFound();
  if (query.isError || !query.data)
    return (
      <ServiceErrorState
        onRetry={() => query.refetch()}
        isRetrying={query.isFetching}
      />
    );
  return <WebhookTestForm key={query.data.id} service={query.data} />;
}

function WebhookTestForm({ service }: { service: MonitoredServiceResponse }) {
  const { status: liveStatus } = useIncidentNotifications();
  const queryClient = useQueryClient();
  const [url, setUrl] = useState(service.webhookUrl);
  const [secret, setSecret] = useState("");
  const [showSecret, setShowSecret] = useState(false);
  const [payload, setPayload] = useState(() =>
    JSON.stringify(
      {
        title: `Test alert from ${service.name}`,
        message: `This is a test webhook for ${service.name}.`,
        severity: "HIGH",
        source: "SignalOps-Demo",
      },
      null,
      2,
    ),
  );
  const [pending, setPending] = useState(false);
  const lock = useRef(false);
  const [lastDelivery, setLastDelivery] = useState<WebhookDelivery | null>(
    null,
  );
  const [result, setResult] = useState<WebhookTestResult | null>(null);
  const [error, setError] = useState("");

  async function send(retry: boolean) {
    if (lock.current || (retry && !lastDelivery)) return;
    lock.current = true;
    setPending(true);
    setError("");
    setResult(null);
    try {
      const delivery = retry
        ? lastDelivery!
        : await prepareWebhookDelivery(url, secret, payload);
      setLastDelivery(delivery);
      const receipt = await sendWebhookDelivery(
        delivery,
        String(service.id),
        getToken(),
      );
      setResult(receipt);
      if (receipt.ok) {
        void queryClient.invalidateQueries({ queryKey: ["incidents"] });
        void queryClient.invalidateQueries({ queryKey: ["dashboard-summary"] });
        void queryClient.invalidateQueries({ queryKey: ["services"] });
        void queryClient.invalidateQueries({
          queryKey: ["service", String(service.id)],
        });
      }
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : "Unable to send the alert.",
      );
    } finally {
      lock.current = false;
      setPending(false);
    }
  }

  const responseText = result?.body.replaceAll(
    secret || "\u0000",
    "[redacted]",
  );
  return (
    <div className="space-y-6">
      <Button
        render={<Link href={`/services/${service.id}`} />}
        nativeButton={false}
        variant="ghost"
        size="sm"
        className="text-muted-foreground"
      >
        <ArrowLeft className="size-4" /> Back to service
      </Button>
      <PageHeader
        title="Test webhook"
        description={`Send a signed alert to ${service.name} and inspect the response. This creates a real incident when the backend accepts it.`}
        action={<EnvironmentBadge environment={service.environment} />}
      />
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>
              <h2>Request</h2>
            </CardTitle>
            <CardDescription>
              Paste the signing secret and send your payload.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              className="space-y-5"
              aria-busy={pending}
              onSubmit={(event) => {
                event.preventDefault();
                void send(false);
              }}
            >
              <div className="space-y-2">
                <Label htmlFor="test-webhook-url">Webhook URL</Label>
                <Input
                  id="test-webhook-url"
                  type="url"
                  required
                  value={url}
                  onChange={(event) => setUrl(event.target.value)}
                  className="h-10"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="test-webhook-secret">Signing secret</Label>
                <div className="relative">
                  <Input
                    id="test-webhook-secret"
                    type={showSecret ? "text" : "password"}
                    required
                    autoComplete="off"
                    spellCheck={false}
                    value={secret}
                    onChange={(event) => setSecret(event.target.value)}
                    placeholder="Paste this service’s webhook secret"
                    className="h-10 pr-10"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => setShowSecret((value) => !value)}
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                    aria-label={
                      showSecret ? "Hide signing secret" : "Show signing secret"
                    }
                  >
                    {showSecret ? (
                      <EyeOff className="size-4" />
                    ) : (
                      <Eye className="size-4" />
                    )}
                  </Button>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  The secret stays in this page’s memory. Only the signature is
                  sent.
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="test-webhook-payload">JSON payload</Label>
                <Textarea
                  id="test-webhook-payload"
                  required
                  spellCheck={false}
                  value={payload}
                  onChange={(event) => setPayload(event.target.value)}
                  className="min-h-64 font-mono text-xs leading-relaxed"
                />
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Sent exactly as entered, including whitespace. You can also
                  submit malformed JSON to test backend validation.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button type="submit" size="lg" disabled={pending}>
                  {pending ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <Send className="size-4" />
                  )}{" "}
                  {pending ? "Sending…" : "Send alert"}
                </Button>
                <Button
                  type="button"
                  size="lg"
                  variant="outline"
                  disabled={pending || !lastDelivery}
                  onClick={() => void send(true)}
                >
                  <RotateCcw className="size-4" /> Retry last delivery
                </Button>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Send generates a new event ID. Retry reuses the previous URL,
                signature, event ID, and exact payload, even after edits.
              </p>
            </form>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>
              <h2>Response</h2>
            </CardTitle>
            <CardDescription>
              The actual HTTP response from the webhook endpoint.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div role="status" aria-live="polite" className="space-y-4">
              {pending && (
                <p className="text-sm text-muted-foreground">
                  Sending signed request…
                </p>
              )}
              {!pending && !result && !error && (
                <p className="py-8 text-center text-sm text-muted-foreground">
                  Send an alert to see its response here.
                </p>
              )}
              {error && (
                <Alert variant="destructive">
                  <CircleAlert />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}
              {result && (
                <>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">HTTP {result.status}</Badge>
                    <span
                      className={
                        result.ok
                          ? "text-sm text-emerald-700"
                          : "text-sm text-destructive"
                      }
                    >
                      {result.ok ? "Webhook accepted" : "Webhook rejected"}
                    </span>
                  </div>
                  {result.ok && (
                    <Alert>
                      <CheckCircle2 />
                      <AlertDescription>
                        Open the incident list to confirm the result. A retried
                        event should reuse the original receipt if the backend
                        supports event-ID deduplication.
                      </AlertDescription>
                    </Alert>
                  )}
                </>
              )}
            </div>
            {lastDelivery && (
              <div className="space-y-1">
                <p className="text-xs font-medium text-muted-foreground">
                  Event ID
                </p>
                <code className="break-all text-xs">
                  {lastDelivery.eventId}
                </code>
              </div>
            )}
            {result && (
              <pre className="max-h-96 overflow-auto whitespace-pre-wrap break-words rounded-lg border border-border bg-muted/40 p-4 font-mono text-xs leading-relaxed">
                {responseText || "Empty response body"}
              </pre>
            )}
            <Button
              render={<Link href="/incidents" />}
              nativeButton={false}
              variant="outline"
              size="lg"
            >
              View incidents
            </Button>
            <p className="text-xs leading-relaxed text-muted-foreground">
              The incident list and dashboard refresh after an accepted request.
              {liveStatus === "connected"
                ? "Live notifications connected. New incident events appear in the bell and banner."
                : liveStatus === "connecting"
                  ? "Connecting live notifications…"
                  : "Live notifications unavailable. You can still verify the webhook response and incident list."}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
