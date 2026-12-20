import Link from "next/link";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AuthLayout } from "@/features/auth/components/auth-layout";
import { LoginForm } from "@/features/auth/components/login-form";

export default function LoginPage() {
  return (
    <AuthLayout description="Centralize alerts, track incident progress, and maintain a complete operational timeline. Built for high-stakes operational environments.">
      <Card className="w-full max-w-[400px] gap-6 p-6">
        <CardHeader className="px-0">
          <CardTitle>
            <h1 className="text-xl font-semibold tracking-tight">
              Welcome back
            </h1>
          </CardTitle>
          <CardDescription>Sign in to continue to SignalOps</CardDescription>
        </CardHeader>
        <CardContent className="px-0">
          <LoginForm />
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
            >
              Create account
            </Link>
          </p>
        </CardContent>
      </Card>
    </AuthLayout>
  );
}
