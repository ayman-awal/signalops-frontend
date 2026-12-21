export interface WebhookDelivery {
  url: string;
  body: string;
  eventId: string;
  signature: string;
}

export interface WebhookTestResult {
  status: number;
  ok: boolean;
  body: string;
}

export async function prepareWebhookDelivery(
  url: string,
  secret: string,
  body: string,
): Promise<WebhookDelivery> {
  let endpoint: URL;
  try {
    endpoint = new URL(url);
  } catch {
    throw new Error("Enter a valid webhook URL.");
  }
  if (
    !["http:", "https:"].includes(endpoint.protocol) ||
    endpoint.username ||
    endpoint.password ||
    endpoint.hash
  ) {
    throw new Error(
      "Use an HTTP(S) webhook URL without embedded credentials or a fragment.",
    );
  }
  if (!secret) throw new Error("Paste the service's webhook secret.");
  const encoder = new TextEncoder();
  const bytes = encoder.encode(body);
  if (!body.trim()) throw new Error("Enter a webhook payload.");
  if (bytes.length > 1_048_576)
    throw new Error("Keep the payload under 1 MiB.");
  if (!globalThis.crypto?.subtle)
    throw new Error(
      "Signing requires HTTPS or localhost. Open this app using a secure connection.",
    );
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const digest = new Uint8Array(await crypto.subtle.sign("HMAC", key, bytes));
  const signature = Array.from(digest, (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
  return {
    url: endpoint.href,
    body,
    eventId: crypto.randomUUID(),
    signature: `sha256=${signature}`,
  };
}

export async function sendWebhookDelivery(
  delivery: WebhookDelivery,
  serviceId: string,
  token: string | null,
): Promise<WebhookTestResult> {
  if (!token) throw new Error("Sign in again before testing the webhook.");
  let response: Response;
  try {
    response = await fetch(
      `/api/services/${encodeURIComponent(serviceId)}/test-webhook`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(delivery),
        credentials: "omit",
        referrerPolicy: "no-referrer",
        redirect: "error",
        signal: AbortSignal.timeout(30_000),
      },
    );
  } catch {
    throw new Error(
      "Could not reach the frontend's webhook tester. Retry keeps the original event ID if the request timed out after persistence.",
    );
  }
  const result = await response.json();
  if (!response.ok)
    throw new Error(
      result.message || "The webhook tester could not complete the request.",
    );
  return result as WebhookTestResult;
}
