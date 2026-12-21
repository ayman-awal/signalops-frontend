"use client";

import { useSyncExternalStore } from "react";

import { getToken, SESSION_EVENT } from "@/lib/auth/token";

function getServerSnapshot(): string | null {
  return null;
}

function subscribe(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  window.addEventListener(SESSION_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(SESSION_EVENT, callback);
  };
}

export function useToken(): string | null {
  return useSyncExternalStore(subscribe, getToken, getServerSnapshot);
}
