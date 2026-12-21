import Link from "next/link";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AuthLayout } from "@/features/auth/components/auth-layout";
import { RegisterForm } from "@/features/auth/components/register-form";

export default function RegisterPage() {
  return (
    <AuthLayout description="Centralize alerts, track incident progress, and maintain a complete operational timeline for your entire stack.">
      <Card className="w-full max-w-[420px] gap-7 p-6 sm:p-8">
        <CardHeader className="px-0">
          <CardTitle>
            <h1 className="text-2xl font-semibold tracking-tight">
              Create your account
            </h1>
          </CardTitle>
          <CardDescription className="mt-1">
            Start managing incidents with SignalOps
          </CardDescription>
        </CardHeader>
        <CardContent className="px-0">
          <RegisterForm />
          <p className="mt-7 border-t border-border pt-5 text-center text-xs leading-relaxed text-muted-foreground">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
            >
              Sign in
            </Link>
          </p>
        </CardContent>
      </Card>
    </AuthLayout>
  );
}
