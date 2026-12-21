import { relayWebhookTest } from "@/features/services/lib/webhook-test-relay";

export const runtime = "nodejs";

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  return relayWebhookTest(
    request,
    id,
    process.env.API_BASE_URL || process.env.NEXT_PUBLIC_API_BASE_URL,
  );
}
