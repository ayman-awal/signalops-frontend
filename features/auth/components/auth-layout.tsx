import { Brand } from "@/components/layout/brand";

export function AuthLayout({
  children,
  description,
}: {
  children: React.ReactNode;
  description: string;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[45fr_55fr]">
      <div className="hidden flex-col justify-between border-r border-border bg-sidebar p-12 lg:flex">
        <Brand href="/login" />
        <div className="max-w-sm py-16">
          <h2 className="text-4xl font-medium leading-tight tracking-tight">
            Respond to incidents with clarity.
          </h2>
          <p className="mt-5 text-sm leading-7 text-muted-foreground">
            {description}
          </p>
        </div>
        <div aria-hidden="true" />
      </div>
      <div className="flex min-w-0 flex-col items-center justify-center gap-8 px-4 py-10 sm:px-8">
        <div className="lg:hidden">
          <Brand href="/login" />
        </div>
        {children}
      </div>
    </div>
  );
}
