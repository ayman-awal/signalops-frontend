"use client";

import { useState } from "react";

export function useCopyToClipboard(resetDelay = 1500) {
  const [copied, setCopied] = useState(false);

  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), resetDelay);
    } catch {
      // Clipboard access can fail (permissions, insecure context, etc.) —
      // fail silently rather than crashing the page.
    }
  };

  return { copied, copy };
}
