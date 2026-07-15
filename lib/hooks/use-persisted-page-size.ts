"use client";

import { useSyncExternalStore } from "react";

function subscribe(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

export function usePersistedPageSize(
  key: string,
  defaultValue: number
): [number, (value: number) => void] {
  const getSnapshot = () => {
    const stored = window.localStorage.getItem(key);
    const parsed = stored ? Number(stored) : NaN;
    return Number.isFinite(parsed) && parsed > 0 ? parsed : defaultValue;
  };

  const getServerSnapshot = () => defaultValue;

  const pageSize = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const setPageSize = (value: number) => {
    window.localStorage.setItem(key, String(value));
    window.dispatchEvent(new StorageEvent("storage", { key }));
  };

  return [pageSize, setPageSize];
}
