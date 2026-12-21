# Test a service webhook

Start the frontend and backend as usual. Sign in, open a service, and select **Test webhook**, or append `/test` to its URL: `/services/4/test`.

The webhook URL is prefilled. Paste the service's signing secret, edit the JSON payload, and select **Send alert**. The browser signs the exact UTF-8 payload using HMAC-SHA256 and sends the signature, source, and a new UUID event identifier. The secret is held only in component memory; it is not saved to localStorage, a URL, an environment file, or sent as a request field. Your login JWT is not forwarded to the webhook URL.

On a completed backend, a new delivery returns **201**. Select **View incidents** and confirm the incident. Returning to this page or reloading clears the pasted secret and saved delivery.

**Retry last delivery** reuses the previous URL, signature, event ID and body, even after form edits. With backend event-ID deduplication, expect **200**, the same receipt ID, and no second incident. Selecting **Send alert** again creates a new event ID, even for identical text, and should create a separate incident.

To test rejection, paste an incorrect secret and send a new alert: expect **401**. To test payload validation, submit malformed JSON with the correct secret: expect **400**. The tester deliberately sends the text verbatim rather than silently fixing it.

This page sends actual requests and can create real incidents. Access uses the existing authenticated service API and route guard. Backend permissions remain authoritative; knowing a webhook signing secret is itself permission to submit alerts to that webhook.

Delivery goes through the same-origin Next.js route `/api/services/<id>/test-webhook`, so webhook CORS preflights are not required. The relay uses your JWT only to verify service access with the existing backend. It forwards the saved body/signature unchanged, without your JWT, to the service's registered webhook URL. The registered URL must match the configured backend origin; arbitrary targets and redirects are rejected. The signing secret never leaves component memory. The frontend server must be able to reach `NEXT_PUBLIC_API_BASE_URL`. Signing requires HTTPS or localhost. A timeout is not proof of failure: retry with the saved event ID to avoid creating an extra alert.

Successful requests invalidate the service, incidents, and dashboard queries. A separate authenticated STOMP connection receives incident events and shows a banner and unread bell entry. Open the bell to check connection status; an HTTP 201 by itself does not prove WebSocket delivery. Wait for **Live notifications connected**, send a new alert, and expect one banner and one bell entry. Retrying the same delivery should not produce another event. See [live notifications](live-notifications.md).

The relay uses the existing `NEXT_PUBLIC_API_BASE_URL`. An optional server-only `API_BASE_URL` can override it when needed; the registered webhook must still belong to that backend origin. No additional setting is needed for the usual local setup.

Run sender tests with `npm run test:webhook` (Node 22.18+). They verify service authorization, target restrictions, actual HTTP body bytes/signatures, and retry identity against a local fake receiver; they do not certify your backend's persistence or notification behavior.
