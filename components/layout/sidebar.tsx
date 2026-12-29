"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Brand } from "@/components/layout/brand";
import { navItems } from "@/components/layout/navigation";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { formatDisplayName, getInitials } from "@/lib/auth/format-user";
import { useStoredUser } from "@/lib/auth/use-stored-user";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const pathname = usePathname();
  const user = useStoredUser();
  const displayName = user ? formatDisplayName(user.name) : "";

  return (
    <aside className="hidden w-60 shrink-0 flex-col overflow-y-auto border-r border-sidebar-border bg-sidebar lg:flex">
      <div className="flex h-16 shrink-0 items-center px-5">
        <Brand />
      </div>
      <nav aria-label="Main navigation" className="space-y-1 px-3 py-6">
        <p className="mb-3 px-3 text-[11px] font-medium text-muted-foreground">
          Workspace
        </p>
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex h-10 items-center gap-3 rounded-lg px-3 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-sidebar-ring",
                isActive
                  ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground"
                  : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground",
              )}
            >
              <item.icon className="size-4 shrink-0" aria-hidden="true" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      {user && (
        <div className="mx-3 mb-3 mt-auto flex items-center gap-3 rounded-lg border border-sidebar-border bg-muted/30 px-3 py-3">
          <Avatar>
            <AvatarFallback className="bg-primary/10 text-xs font-medium text-primary">
              {getInitials(user.name)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p
              className="truncate text-sm font-medium text-sidebar-foreground"
              title={displayName}
            >
              {displayName}
            </p>
            <p
              className="mt-0.5 truncate text-xs text-muted-foreground"
              title={user.email}
            >
              {user.email}
            </p>
          </div>
        </div>
      )}
    </aside>
  );
}
