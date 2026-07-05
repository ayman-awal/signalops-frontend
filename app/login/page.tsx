import Link from "next/link";
import { Siren, TriangleAlert, Share2, ClipboardCheck } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LoginForm } from "@/features/auth/components/login-form";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen">
      {/* Left Column - marketing panel */}
      <div className="relative hidden w-[45%] flex-col justify-between overflow-hidden bg-slate-950 p-12 text-white lg:flex">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, rgba(37,99,235,0.5) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(37,99,235,0.4) 0%, transparent 50%)",
          }}
        />

        <div className="relative z-10 flex items-center gap-3">
          <div className="flex size-8 items-center justify-center rounded bg-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.5)]">
            <Siren className="size-4 text-white" />
          </div>
          <span className="text-2xl font-semibold tracking-tight">SignalOps</span>
        </div>

        <div className="relative z-10 max-w-lg space-y-6">
          <h1 className="text-[40px] font-semibold leading-[48px] tracking-tight">
            Respond to incidents with clarity.
          </h1>
          <p className="max-w-md leading-relaxed text-blue-100">
            Centralize alerts, track incident progress, and maintain a complete
            operational timeline. Built for high-stakes operational
            environments.
          </p>

          <div className="flex items-center gap-4 pt-8">
            <div className="relative flex size-12 items-center justify-center rounded-lg border border-white/20 bg-white/10 backdrop-blur-sm">
              <TriangleAlert className="size-5 text-blue-100" />
            </div>
            <div className="relative flex size-12 items-center justify-center rounded-lg border border-blue-400/30 bg-blue-600/80 shadow-[0_0_20px_rgba(37,99,235,0.4)] backdrop-blur-sm">
              <Share2 className="size-5 text-white" />
              <div className="absolute -right-2 -top-2 flex size-4 items-center justify-center rounded-full bg-red-500">
                <div className="size-2 animate-pulse rounded-full bg-white" />
              </div>
            </div>
            <div className="flex size-12 items-center justify-center rounded-lg border border-white/20 bg-white/10 backdrop-blur-sm">
              <ClipboardCheck className="size-5 text-blue-100" />
            </div>
          </div>
        </div>

        <div className="relative z-10" />
      </div>

      {/* Right Column - login form */}
      <div className="relative flex w-full flex-col items-center justify-center bg-background px-6 lg:w-[55%]">
        <div className="absolute left-8 top-8 flex items-center gap-3 lg:hidden">
          <div className="flex size-8 items-center justify-center rounded bg-primary">
            <Siren className="size-4 text-primary-foreground" />
          </div>
          <span className="text-lg font-semibold tracking-tight text-foreground">
            SignalOps
          </span>
        </div>

        <Card className="w-full max-w-[420px] p-8">
          <CardHeader className="mb-2 items-center px-0 text-center">
            <CardTitle className="text-xl">Welcome back</CardTitle>
            <CardDescription>Sign in to continue to SignalOps</CardDescription>
          </CardHeader>
          <CardContent className="px-0">
            <LoginForm />
            <p className="mt-8 text-center text-sm text-muted-foreground">
              Don&apos;t have an account?{" "}
              <Link
                href="/register"
                className="font-medium text-primary hover:underline"
              >
                Create account
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
