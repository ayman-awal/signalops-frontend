import Link from "next/link";
import { Siren } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { RegisterForm } from "@/features/auth/components/register-form";

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen">
      {/* Left Column - marketing panel */}
      <div className="relative hidden w-[45%] flex-col justify-between overflow-hidden bg-slate-950 p-12 text-white lg:flex">
        <div className="pointer-events-none absolute inset-0 opacity-10">
          <div className="absolute left-0 top-0 h-full w-full translate-x-1/2 translate-y-1/2 rounded-full border border-white/20" />
          <div className="absolute left-0 top-0 h-full w-full translate-x-1/4 translate-y-1/4 rounded-full border border-white/10" />
        </div>

        <div className="relative z-10 flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded bg-blue-600">
            <Siren className="size-5 text-white" />
          </div>
          <span className="text-2xl font-bold tracking-tight">SignalOps</span>
        </div>

        <div className="relative z-10 max-w-md space-y-4">
          <h1 className="text-[44px] font-bold leading-[52px] tracking-tight">
            Respond to incidents with clarity.
          </h1>
          <p className="text-lg leading-relaxed text-slate-300">
            Centralize alerts, track incident progress, and maintain a
            complete operational timeline for your entire stack.
          </p>
        </div>

        <div className="relative z-10" />
      </div>

      {/* Right Column - registration form */}
      <div className="flex w-full items-center justify-center bg-background p-8 lg:w-[55%]">
        <div className="w-full max-w-[440px]">
          <div className="mb-10 flex items-center justify-center gap-2 lg:hidden">
            <div className="flex size-8 items-center justify-center rounded bg-primary">
              <Siren className="size-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold tracking-tight text-foreground">
              SignalOps
            </span>
          </div>

          <Card className="p-8 shadow-sm">
            <CardHeader className="mb-2 px-0">
              <CardTitle className="text-2xl">Create your account</CardTitle>
              <CardDescription>
                Start managing incidents with SignalOps
              </CardDescription>
            </CardHeader>
            <CardContent className="px-0">
              <RegisterForm />
              <div className="mt-8 border-t border-border pt-6 text-center">
                <p className="text-sm text-muted-foreground">
                  Already have an account?{" "}
                  <Link
                    href="/login"
                    className="font-semibold text-primary underline-offset-4 transition-all hover:underline"
                  >
                    Sign in
                  </Link>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
