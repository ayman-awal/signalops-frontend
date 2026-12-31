"use client";

import { useSyncExternalStore } from "react";

import { getToken, SESSION_EVENT } from "@/lib/auth/token";

function getServerSnapshot(): undefined {
  return undefined;
}

function subscribe(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  window.addEventListener(SESSION_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(SESSION_EVENT, callback);
  };
}

// Undefined until the browser can distinguish a guest from a signed-in user.
export function useSessionToken(): string | null | undefined {
  return useSyncExternalStore(subscribe, getToken, getServerSnapshot);
}

export function useToken(): string | null {
  return useSessionToken() ?? null;
}
