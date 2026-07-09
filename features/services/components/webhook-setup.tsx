"use client";

import { Copy, Check } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { useCopyToClipboard } from "@/features/services/lib/use-copy-to-clipboard";

const REQUIRED_HEADERS = [
  { name: "X-SignalOps-Signature", value: "HMAC SHA256" },
  { name: "X-SignalOps-Source", value: "SignalOps-Gateway" },
  { name: "Content-Type", value: "application/json" },
];

const SAMPLE_PAYLOAD_FIELDS: [string, string][] = [
  ["severity", "CRITICAL"],
  ["message", "Payment timeout"],
  ["host", "payments-api-01"],
];

const SAMPLE_PAYLOAD_TEXT = JSON.stringify(
  Object.fromEntries(SAMPLE_PAYLOAD_FIELDS),
  null,
  2
);

export function WebhookSetup({ webhookUrl }: { webhookUrl: string }) {
  const endpointCopy = useCopyToClipboard();
  const payloadCopy = useCopyToClipboard();

  return (
    <section className="rounded-lg border border-border bg-card p-6">
      <div className="mb-6">
        <h2 className="font-semibold text-foreground">Webhook setup</h2>
        <p className="mt-1 text-muted-foreground">
          Send signed alert payloads to this endpoint.
        </p>
      </div>

      <div className="space-y-6">
        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Endpoint
          </label>
          <div className="flex items-center gap-2">
            <Badge className="h-6 rounded px-3 text-[11px] font-bold">
              POST
            </Badge>
            <div className="flex flex-1 items-center justify-between overflow-hidden rounded-lg border border-input bg-muted/40 px-3 py-2">
              <code className="truncate font-mono text-sm text-foreground">
                {webhookUrl}
              </code>
              <button
                type="button"
                onClick={() => endpointCopy.copy(webhookUrl)}
                aria-label={
                  endpointCopy.copied ? "Endpoint URL copied" : "Copy endpoint URL"
                }
                className="ml-2 flex-shrink-0 text-muted-foreground transition-colors hover:text-primary"
              >
                {endpointCopy.copied ? (
                  <Check className="size-[18px] text-emerald-600" />
                ) : (
                  <Copy className="size-[18px]" />
                )}
              </button>
            </div>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Required headers
          </label>
          <div className="space-y-2 rounded-lg border border-border bg-background p-3">
            {REQUIRED_HEADERS.map((header) => (
              <div
                key={header.name}
                className="flex items-center justify-between font-mono text-xs"
              >
                <span className="text-muted-foreground">{header.name}</span>
                <span className="text-foreground">{header.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Sample JSON payload
            </label>
            <button
              type="button"
              onClick={() => payloadCopy.copy(SAMPLE_PAYLOAD_TEXT)}
              aria-label={
                payloadCopy.copied ? "Payload copied" : "Copy payload"
              }
              className="flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
            >
              {payloadCopy.copied ? (
                <Check className="size-[14px]" />
              ) : (
                <Copy className="size-[14px]" />
              )}
              {payloadCopy.copied ? "Copied" : "Copy payload"}
            </button>
          </div>
          <pre className="overflow-x-auto rounded-lg border border-border bg-muted/30 p-4 font-mono text-xs leading-relaxed text-foreground">
            <span className="text-blue-600">{"{"}</span>
            {SAMPLE_PAYLOAD_FIELDS.map(([key, value], index) => (
              <span key={key}>
                {"\n  "}
                <span className="text-purple-600">&quot;{key}&quot;</span>
                {": "}
                <span className="text-emerald-600">&quot;{value}&quot;</span>
                {index < SAMPLE_PAYLOAD_FIELDS.length - 1 ? "," : ""}
              </span>
            ))}
            {"\n"}
            <span className="text-blue-600">{"}"}</span>
          </pre>
        </div>
      </div>
    </section>
  );
}
