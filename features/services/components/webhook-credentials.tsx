"use client";

import { useState } from "react";
import { Copy, Check, Eye, EyeOff, TriangleAlert } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
    <Card>
      <CardHeader>
        <CardTitle>
          <h2>Webhook credentials</h2>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <label className="mb-1 block text-xs font-medium text-muted-foreground">
            Webhook URL
          </label>
          <div className="flex h-9 items-center gap-2 rounded-lg border border-input bg-muted/30 pl-3 pr-1">
            <code className="min-w-0 flex-1 truncate font-mono text-sm text-foreground">
              {webhookUrl}
            </code>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={() => urlCopy.copy(webhookUrl)}
              aria-label={
                urlCopy.copied ? "Webhook URL copied" : "Copy webhook URL"
              }
              className="text-muted-foreground"
            >
              {urlCopy.copied ? (
                <Check className="size-[18px] text-emerald-600" />
              ) : (
                <Copy className="size-[18px]" />
              )}
            </Button>
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-muted-foreground">
            Webhook secret
          </label>
          <div className="flex h-9 items-center gap-2 rounded-lg border border-input bg-muted/30 pl-3 pr-1">
            <code className="min-w-0 flex-1 truncate font-mono text-sm tracking-widest text-foreground">
              {isSecretVisible
                ? webhookSecret
                : "•".repeat(webhookSecret.length)}
            </code>
            <div className="flex shrink-0 items-center">
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() => setIsSecretVisible((prev) => !prev)}
                aria-label={
                  isSecretVisible
                    ? "Hide webhook secret"
                    : "Show webhook secret"
                }
                className="text-muted-foreground"
              >
                {isSecretVisible ? (
                  <EyeOff className="size-[18px]" />
                ) : (
                  <Eye className="size-[18px]" />
                )}
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={() => secretCopy.copy(webhookSecret)}
                aria-label={
                  secretCopy.copied
                    ? "Webhook secret copied"
                    : "Copy webhook secret"
                }
                className="text-muted-foreground"
              >
                {secretCopy.copied ? (
                  <Check className="size-[18px] text-emerald-600" />
                ) : (
                  <Copy className="size-[18px]" />
                )}
              </Button>
            </div>
          </div>
        </div>

        <Alert
          role="note"
          className="border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-200"
        >
          <TriangleAlert />
          <AlertTitle>Store this secret securely.</AlertTitle>
          <AlertDescription className="text-amber-800 dark:text-amber-300">
            It is used to verify signed webhook requests.
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  );
}
