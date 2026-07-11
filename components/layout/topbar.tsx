"use client";

import { Bell } from "lucide-react";

import { useStoredUser } from "@/lib/auth/use-stored-user";

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function Topbar({ title }: { title: string }) {
  const user = useStoredUser();

  return (
    <header className="fixed left-0 right-0 top-0 z-40 flex h-16 items-center justify-between border-b border-border bg-card px-6 md:left-60">
      <div className="font-semibold text-foreground">{title}</div>
      <div className="flex items-center gap-4">
        <button
          type="button"
          className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          aria-label="Notifications"
        >
          <Bell className="size-[18px]" />
        </button>
        <div
          className="flex size-8 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-secondary-foreground"
          title={user?.name}
        >
          {user ? getInitials(user.name) : ""}
        </div>
      </div>
    </header>
  );
}
