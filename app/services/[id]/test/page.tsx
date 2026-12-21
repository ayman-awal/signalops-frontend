import { WebhookTestView } from "@/features/services/components/webhook-test-view";

export default async function WebhookTestPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <div className="mx-auto max-w-[1440px]">
      <WebhookTestView key={id} id={id} />
    </div>
  );
}
