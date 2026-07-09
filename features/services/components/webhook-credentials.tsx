"use client";

import { useState } from "react";
import { Copy, Check, Eye, EyeOff, TriangleAlert } from "lucide-react";

import { useCopyToClipboard } from "@/features/services/lib/use-copy-to-clipboard";

export function WebhookCredentials({
  webhookUrl,
  webhookSecret,
}: {
  webhookUrl: string;
  webhookSecret: string;
}) {
  const [isSecretVisible, setIsSecretVisible] = useState(false);
  const urlCopy = useCopyToClipboard();
  const secretCopy = useCopyToClipboard();

  return (
    <section className="rounded-lg border border-border bg-card p-6">
      <h2 className="mb-4 font-semibold text-foreground">
        Webhook credentials
      </h2>
      <div className="space-y-4">
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Webhook URL
          </label>
          <div className="flex h-9 items-center rounded-lg border border-input bg-muted/40 px-3">
            <code className="flex-1 truncate font-mono text-sm text-foreground">
              {webhookUrl}
            </code>
            <button
              type="button"
              onClick={() => urlCopy.copy(webhookUrl)}
              aria-label={
                urlCopy.copied ? "Webhook URL copied" : "Copy webhook URL"
              }
              className="ml-2 flex-shrink-0 text-muted-foreground transition-colors hover:text-primary"
            >
              {urlCopy.copied ? (
                <Check className="size-[18px] text-emerald-600" />
              ) : (
                <Copy className="size-[18px]" />
              )}
            </button>
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Webhook secret
          </label>
          <div className="flex h-9 items-center rounded-lg border border-input bg-muted/40 px-3">
            <code className="flex-1 truncate font-mono text-sm tracking-widest text-foreground">
              {isSecretVisible
                ? webhookSecret
                : "•".repeat(webhookSecret.length)}
            </code>
            <div className="ml-2 flex flex-shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setIsSecretVisible((prev) => !prev)}
                aria-label={
                  isSecretVisible ? "Hide webhook secret" : "Show webhook secret"
                }
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                {isSecretVisible ? (
                  <EyeOff className="size-[18px]" />
                ) : (
                  <Eye className="size-[18px]" />
                )}
              </button>
              <button
                type="button"
                onClick={() => secretCopy.copy(webhookSecret)}
                aria-label={
                  secretCopy.copied
                    ? "Webhook secret copied"
                    : "Copy webhook secret"
                }
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                {secretCopy.copied ? (
                  <Check className="size-[18px] text-emerald-600" />
                ) : (
                  <Copy className="size-[18px]" />
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-3 rounded-lg border border-amber-200 bg-amber-50 p-3">
          <TriangleAlert className="mt-0.5 size-[18px] flex-shrink-0 text-amber-600" />
          <p className="text-xs leading-tight text-amber-800">
            <span className="font-bold">Store this secret securely.</span> It
            is used to verify signed webhook requests.
          </p>
        </div>
      </div>
    </section>
  );
}
