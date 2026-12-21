# Live incident notifications

The frontend connects to the backend's native `/ws` endpoint using STOMP 1.2. Its URL is derived from `NEXT_PUBLIC_API_BASE_URL` (HTTP → WS, HTTPS → WSS). `NEXT_PUBLIC_WS_URL` optionally overrides it. Restart the frontend after changing public environment variables. The backend must run its WebSocket implementation and allow this frontend's origin in its WebSocket configuration. The webhook HTTP relay does not proxy WebSocket connections.

JWT authentication uses the STOMP CONNECT `Authorization: Bearer <token>` header, never URL parameters. The frontend subscribes only to `/topic/services/<id>/incidents` for services returned by the authenticated service API. The backend must independently enforce CONNECT, subscription, and outbound delivery authorization. Service access is refreshed on connection/reconnection, window focus, service query activity, and every 30 seconds. Services removed from the list are unsubscribed and their feed entries removed.

Supported messages:

```json
{
  "schemaVersion": 1,
  "eventId": "42663c2c-6f39-46fb-9adb-9d6017e94138",
  "eventType": "INCIDENT_CREATED",
  "incidentId": 19,
  "serviceId": 5,
  "severity": "HIGH",
  "status": "TRIGGERED",
  "occurredAt": "2026-12-21T10:00:00Z"
}
```

`INCIDENT_UPDATED` and `INCIDENT_STATUS_CHANGED` use the same fields. Unexpected versions/types, invalid IDs, malformed messages, and messages for the wrong service are ignored. Extra payload fields are discarded. Notifications contain event metadata and the authorized service name, not raw webhook bodies, credentials, or signing secrets.

An accepted event produces a banner and unread bell entry. Click to open the incident and mark it read; **Mark all as read** clears unread counts. Dismissing a banner leaves its entry in the bell. The global provider survives navigation. It retains at most 50 entries and deduplicates the most recent 1,000 event identifiers. The feed is memory-only, clears on logout/account change, and does not provide historical notifications after a page reload.

Events invalidate incident lists/details/comments, services/details, and the dashboard. Connecting or reconnecting also invalidates those queries to synchronize current REST data. Reconnection retries every five seconds; the bell reports unavailable connections and has a manual reconnect action. No notification is invented from HTTP success. JWT expiry or logout stops the connection. STOMP frame logging is disabled.

The in-memory backend broker does not replay missed events or share messages between server instances. REST synchronization restores current data after reconnect, but cannot reconstruct every missed notification. Horizontally scaled live delivery requires a backend deployment design beyond this frontend.

Run event validation tests with `npm run test:notifications`. Browser checks use a simulated STOMP server to verify CONNECT authentication, authorized destinations, event deduplication, cache refresh, reconnect, and logout. A full deployment test still requires the running backend's WebSocket endpoint.
