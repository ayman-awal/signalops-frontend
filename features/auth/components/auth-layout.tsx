import { Brand } from "@/components/layout/brand";

const workflow = [
  { label: "Receive", description: "Signed alerts from your services." },
  {
    label: "Investigate",
    description: "A shared timeline for every incident.",
  },
  {
    label: "Resolve",
    description: "Track each response through to resolution.",
  },
];

export function AuthLayout({
  children,
  description,
}: {
  children: React.ReactNode;
  description: string;
}) {
  return (
    <main className="grid h-dvh grid-cols-1 auto-rows-[minmax(min-content,1fr)] overflow-y-auto lg:grid-cols-[45fr_55fr]">
      <div className="hidden flex-col justify-between gap-12 border-r border-border bg-card px-10 py-8 lg:flex xl:px-14">
        <Brand href="/login" />
        <div className="max-w-md py-8">
          <p className="mb-5 text-xs font-medium text-primary">
            Incident management
          </p>
          <h2 className="text-[40px] font-semibold leading-[1.15] tracking-tight xl:text-[44px]">
            Respond to incidents
            <br />
            with clarity.
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-7 text-muted-foreground">
            {description}
          </p>
          <ol className="mt-12 divide-y divide-border border-y border-border">
            {workflow.map((step, index) => (
              <li key={step.label} className="flex items-start gap-4 py-4">
                <span className="pt-0.5 font-mono text-xs text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="text-sm font-medium">{step.label}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div aria-hidden="true" />
      </div>
      <div className="flex min-w-0 flex-col items-center justify-center gap-8 bg-background px-4 py-10 sm:px-8">
        <div className="lg:hidden">
          <Brand href="/login" />
        </div>
        {children}
      </div>
    </main>
  );
}
