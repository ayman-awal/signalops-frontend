import { AppShell } from "@/components/layout/app-shell";

export default function ServiceDetailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell title="Services">{children}</AppShell>;
}
