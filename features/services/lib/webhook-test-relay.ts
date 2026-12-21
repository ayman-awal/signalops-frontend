function error(status: number, message: string) {
  return Response.json(
    { message },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}

export async function relayWebhookTest(
  request: Request,
  serviceId: string,
  backendUrl: string | undefined,
): Promise<Response> {
  if (!/^[1-9]\d*$/.test(serviceId)) return error(400, "Invalid service ID.");
  const authorization = request.headers.get("authorization");
  if (!authorization?.match(/^Bearer \S+$/) || authorization.length > 8192)
    return error(401, "Sign in again before testing the webhook.");
  let backend: URL;
  try {
    backend = new URL(backendUrl ?? "");
    if (
      !["http:", "https:"].includes(backend.protocol) ||
      backend.username ||
      backend.password
    )
      throw new Error();
  } catch {
    return error(
      503,
      "Configure NEXT_PUBLIC_API_BASE_URL for the frontend server.",
    );
  }

  let delivery: {
    url: string;
    body: string;
    signature: string;
    eventId: string;
  };
  try {
    if (
      request.headers.get("content-type")?.split(";")[0] !== "application/json"
    )
      return error(415, "Use application/json.");
    const reader = request.body?.getReader();
    if (!reader) return error(400, "Missing request body.");
    const chunks: Uint8Array[] = [];
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > 7_000_000) {
        await reader.cancel();
        return error(413, "Payload is too large.");
      }
      chunks.push(value);
    }
    const bytes = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.length;
    }
    delivery = JSON.parse(new TextDecoder().decode(bytes));
    if (
      !delivery ||
      typeof delivery.url !== "string" ||
      delivery.url.length > 4096 ||
      typeof delivery.body !== "string" ||
      typeof delivery.signature !== "string" ||
      !/^sha256=[0-9a-f]{64}$/.test(delivery.signature) ||
      typeof delivery.eventId !== "string" ||
      !/^[0-9a-f-]{36}$/i.test(delivery.eventId)
    )
      return error(400, "Invalid signed webhook request.");
    if (new TextEncoder().encode(delivery.body).length > 1_048_576)
      return error(413, "Payload is too large.");
  } catch {
    return error(400, "Invalid signed webhook request.");
  }

  try {
    // Authorize against the existing backend, not the client-side route guard.
    const serviceResponse = await fetch(
      new URL(`/api/monitored-services/${serviceId}`, backend),
      {
        headers: { Authorization: authorization },
        cache: "no-store",
        redirect: "error",
        signal: AbortSignal.timeout(10_000),
      },
    );
    if (!serviceResponse.ok) {
      const status = [401, 403, 404].includes(serviceResponse.status)
        ? serviceResponse.status
        : 502;
      return error(
        status,
        status === 401
          ? "Your session expired. Sign in again."
          : "Could not authorize access to this service.",
      );
    }
    const service = await serviceResponse.json();
    if (
      String(service.id) !== serviceId ||
      typeof service.webhookUrl !== "string"
    )
      return error(502, "The backend returned invalid service details.");
    const registered = new URL(service.webhookUrl);
    const requested = new URL(delivery.url);
    if (
      registered.origin !== backend.origin ||
      registered.username ||
      registered.password ||
      registered.hash
    ) {
      return error(
        409,
        "This service's webhook URL does not match the configured backend. Check its backend URL configuration.",
      );
    }
    if (requested.href !== registered.href)
      return error(400, "Use the webhook URL registered for this service.");
    // Only the verified service URL is reachable. Never forward the login JWT.
    const response = await fetch(registered, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-SignalOps-Signature": delivery.signature,
        "X-SignalOps-Event-Id": delivery.eventId,
        "X-SignalOps-Source": "SignalOps-Demo",
      },
      body: delivery.body,
      redirect: "error",
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });
    const body = await response.text();
    return Response.json(
      { status: response.status, ok: response.ok, body },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return error(
      502,
      "The frontend server could not reach the backend. Check its URL and availability. Retry keeps the original event ID if the request timed out after persistence.",
    );
  }
}
