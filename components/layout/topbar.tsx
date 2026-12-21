"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Menu } from "lucide-react";
import { NotificationMenu } from "@/features/notifications/components/notification-menu";

import { navItems } from "@/components/layout/navigation";
import { ProfileMenu } from "@/components/layout/profile-menu";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Topbar({ title }: { title: string }) {
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between border-b border-border bg-card px-4 md:left-60 md:px-8">
      <div className="flex items-center gap-3">
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button variant="ghost" size="icon" />}
            className="md:hidden"
            aria-label="Open navigation"
          >
            <Menu className="size-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-48">
            {navItems.map((item) => (
              <DropdownMenuItem
                key={item.href}
                render={<Link href={item.href} />}
                aria-current={
                  pathname.startsWith(item.href) ? "page" : undefined
                }
              >
                <item.icon />
                {item.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <div className="flex items-center gap-2.5 text-sm">
          <span className="hidden text-muted-foreground sm:inline">
            Workspace
          </span>
          <ChevronRight
            className="hidden size-3.5 text-muted-foreground/60 sm:block"
            aria-hidden="true"
          />
          <span className="font-medium text-foreground">{title}</span>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <NotificationMenu />
        <div className="mx-1 h-5 w-px bg-border" aria-hidden="true" />
        <ProfileMenu />
      </div>
    </header>
  );
}
