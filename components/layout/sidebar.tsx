"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import {
  LayoutDashboard,
  Server,
  AlertTriangle,
  CircleUserRound,
  LogOut,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { clearSession } from "@/lib/auth/token";
import { useStoredUser } from "@/lib/auth/use-stored-user";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/services", label: "Services", icon: Server },
  { href: "/incidents", label: "Incidents", icon: AlertTriangle },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const queryClient = useQueryClient();
  const user = useStoredUser();

  const handleLogout = () => {
    clearSession();
    queryClient.clear();
    router.push("/login");
  };

  return (
    <nav className="fixed left-0 top-0 hidden h-full w-60 flex-col border-r border-border bg-card py-6 md:flex">
      <div className="mb-8 flex items-center gap-3 px-6">
        <div className="flex size-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
          SO
        </div>
        <div>
          <h1 className="text-lg font-bold leading-none tracking-tight text-primary">
            SignalOps
          </h1>
          <p className="mt-1 text-xs text-muted-foreground">
            Incident Management
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-1 px-2">
        {navItems.map((item) => {
          const isActive = pathname?.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-r-lg border-l-4 px-4 py-2 transition-colors",
                isActive
                  ? "border-primary font-bold text-primary"
                  : "border-transparent text-muted-foreground hover:bg-accent hover:text-foreground"
              )}
            >
              <item.icon className="size-[18px]" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>

      <div className="mt-auto flex flex-col gap-1 px-2">
        <div className="flex items-center gap-3 rounded-lg border-l-4 border-transparent px-4 py-2 text-muted-foreground">
          <CircleUserRound className="size-[18px]" />
          <span>{user?.name ?? "Account"}</span>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="flex cursor-pointer items-center gap-3 rounded-lg border-l-4 border-transparent px-4 py-2 text-left text-destructive transition-colors hover:bg-accent"
        >
          <LogOut className="size-[18px]" />
          <span>Logout</span>
        </button>
      </div>
    </nav>
  );
}
