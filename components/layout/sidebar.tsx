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
    <aside className="fixed inset-y-0 left-0 hidden w-60 flex-col border-r border-sidebar-border bg-sidebar md:flex">
      <div className="flex h-16 shrink-0 items-center px-5">
        <Brand />
      </div>
      <nav aria-label="Main navigation" className="space-y-1 px-3 py-4">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex h-9 items-center gap-3 rounded-lg px-3 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-sidebar-ring",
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
        <div className="mt-auto flex items-center gap-3 border-t border-sidebar-border px-5 py-4">
          <Avatar>
            <AvatarFallback className="text-xs font-medium text-foreground">
              {getInitials(user.name)}
            </AvatarFallback>
          </Avatar>
          <p
            className="min-w-0 truncate text-sm font-medium text-sidebar-foreground"
            title={displayName}
          >
            {displayName}
          </p>
        </div>
      )}
    </aside>
  );
}
