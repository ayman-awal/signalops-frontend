"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { useToken } from "@/lib/auth/use-token";

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const token = useToken();

  useEffect(() => {
    if (token === null) {
      router.replace("/login");
    }
  }, [token, router]);

  if (token === null) {
    return null;
  }

  return <>{children}</>;
}
