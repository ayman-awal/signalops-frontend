"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { getToken } from "@/lib/auth/token";
import { useToken } from "@/lib/auth/use-token";

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const token = useToken();

  // `token` (from useSyncExternalStore) can briefly report a stale/null
  // snapshot right after a client-side navigation to a route segment that
  // doesn't share a layout with the previous one. Re-verify against
  // localStorage directly before treating it as a genuine logged-out state,
  // so a real token isn't mistaken for a missing one.
  const isMissing = token === null && getToken() === null;

  useEffect(() => {
    if (isMissing) {
      router.replace("/login");
    }
  }, [isMissing, router]);

  if (isMissing) {
    return null;
  }

  return <>{children}</>;
}
