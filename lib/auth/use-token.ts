"use client";

import { useSyncExternalStore } from "react";

import { getToken } from "@/lib/auth/token";

function getServerSnapshot(): string | null {
  return null;
}

function subscribe(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

export function useToken(): string | null {
  return useSyncExternalStore(subscribe, getToken, getServerSnapshot);
}
