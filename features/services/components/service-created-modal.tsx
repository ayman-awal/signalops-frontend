"use client";

import { useState } from "react";
import { CheckCircle2, Copy, Check, Eye, EyeOff, TriangleAlert } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { Environment } from "@/features/services/types/service";

const WEBHOOK_URL = "http://localhost:8080/api/webhooks/services/1/alerts";
const WEBHOOK_SECRET = "sig_K8sLm92pQx7aB3";

interface ServiceCreatedModalProps {
  serviceName: string;
  environment: Environment;
  onDone: () => void;
  onViewService: () => void;
}

function FieldBox({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex h-9 flex-1 items-center justify-between gap-2 rounded-lg border border-input bg-transparent px-3",
        className
      )}
    >
      {children}
    </div>
  );
}

function CopyIconButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard access can fail (permissions, insecure context, etc.) —
      // fail silently rather than crashing the modal.
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? `${label} copied` : label}
      className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg border border-input text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
    >
      {copied ? (
        <Check className="size-4 text-emerald-600" />
      ) : (
        <Copy className="size-4" />
      )}
    </button>
  );
}

export function ServiceCreatedModal({
  serviceName,
  environment,
  onDone,
  onViewService,
}: ServiceCreatedModalProps) {
  const [isSecretVisible, setIsSecretVisible] = useState(false);

  return (
    <>
      <div className="flex flex-col items-center p-6 text-center">
        <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-primary/10">
          <CheckCircle2 className="size-8 text-primary" />
        </div>
        <DialogTitle className="text-[32px] font-semibold leading-tight">
          Service created
        </DialogTitle>
        <DialogDescription className="mt-1">
          Your webhook credentials are ready.
        </DialogDescription>
      </div>

      <div className="space-y-6 px-6 pb-6">
        <div className="flex items-center justify-between rounded-lg bg-muted/30 p-3">
          <div className="flex flex-col gap-0.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Service name
            </span>
            <span className="text-sm font-semibold text-foreground">
              {serviceName}
            </span>
          </div>
          <div className="flex flex-col items-end gap-0.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Environment
            </span>
            <Badge
              className={cn(
                "border-none",
                environment === "PRODUCTION"
                  ? "bg-destructive/10 text-destructive"
                  : "bg-muted text-muted-foreground"
              )}
            >
              {environment}
            </Badge>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Webhook URL
          </label>
          <div className="flex gap-2">
            <FieldBox>
              <code className="truncate font-mono text-sm text-foreground">
                {WEBHOOK_URL}
              </code>
            </FieldBox>
            <CopyIconButton value={WEBHOOK_URL} label="Copy webhook URL" />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Webhook secret
          </label>
          <div className="flex gap-2">
            <FieldBox>
              <code className="truncate font-mono text-sm text-foreground">
                {isSecretVisible
                  ? WEBHOOK_SECRET
                  : "•".repeat(WEBHOOK_SECRET.length)}
              </code>
              <button
                type="button"
                onClick={() => setIsSecretVisible((prev) => !prev)}
                aria-label={
                  isSecretVisible ? "Hide webhook secret" : "Show webhook secret"
                }
                className="flex-shrink-0 text-muted-foreground transition-colors hover:text-foreground"
              >
                {isSecretVisible ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </button>
            </FieldBox>
            <CopyIconButton value={WEBHOOK_SECRET} label="Copy webhook secret" />
          </div>
        </div>

        <div className="flex gap-3 rounded-lg border border-orange-200 bg-orange-50 p-4">
          <TriangleAlert className="mt-0.5 size-4 flex-shrink-0 text-orange-700" />
          <div className="space-y-1">
            <p className="text-sm font-semibold text-orange-900">
              Store this secret securely.
            </p>
            <p className="text-sm text-orange-900/70">
              It is used to verify signed webhook requests from your service.
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3 border-t border-border bg-muted/30 p-4">
        <Button
          type="button"
          variant="outline"
          onClick={onViewService}
          className="h-9"
        >
          View service
        </Button>
        <Button type="button" onClick={onDone} className="h-9">
          Done
        </Button>
      </div>
    </>
  );
}
