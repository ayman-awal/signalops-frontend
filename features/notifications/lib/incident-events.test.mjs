import assert from "node:assert/strict";
import test from "node:test";
import {
  parseIncidentEvent,
  websocketUrl,
  notificationTitle,
} from "./incident-events.ts";

const event = {
  schemaVersion: 1,
  eventId: "event-1",
  eventType: "INCIDENT_CREATED",
  incidentId: 19,
  serviceId: 5,
  severity: "HIGH",
  status: "TRIGGERED",
  occurredAt: "2026-12-21T10:00:00Z",
};
test("accepts the dedicated event contract and discards sensitive extra fields", () => {
  const parsed = parseIncidentEvent(
    JSON.stringify({
      ...event,
      webhookSecret: "must-not-be-retained",
      payload: { confidential: true },
    }),
  );
  assert.deepEqual(parsed, event);
  assert.equal(notificationTitle(parsed), "New incident · High");
});
test("ignores malformed and unsupported messages", () => {
  for (const value of [
    "{invalid",
    "null",
    JSON.stringify({ ...event, schemaVersion: 2 }),
    JSON.stringify({ ...event, incidentId: -1 }),
    JSON.stringify({ ...event, eventType: "INCIDENT_DELETED" }),
    JSON.stringify({ ...event, occurredAt: "invalid" }),
  ])
    assert.equal(parseIncidentEvent(value), null);
});
test("supports status changes and generic incident updates", () => {
  assert.equal(
    notificationTitle({
      ...event,
      eventType: "INCIDENT_STATUS_CHANGED",
      status: "RESOLVED",
    }),
    "Incident resolved",
  );
  assert.equal(
    notificationTitle({ ...event, eventType: "INCIDENT_UPDATED" }),
    "Incident updated",
  );
});
test("derives native WebSocket URLs without putting credentials in the URL", () => {
  assert.equal(
    websocketUrl(
      "https://api.example.test/base",
      undefined,
      "http://localhost:3000",
    ),
    "wss://api.example.test/ws",
  );
  assert.equal(
    websocketUrl("http://localhost:8080", undefined, "http://localhost:3000"),
    "ws://localhost:8080/ws",
  );
  assert.equal(
    websocketUrl(
      undefined,
      "wss://events.example.test/ws",
      "http://localhost:3000",
    ),
    "wss://events.example.test/ws",
  );
  for (const override of [
    "wss://user:secret@example.test/ws",
    "wss://example.test/ws?token=secret",
    "file:///ws",
  ])
    assert.throws(() =>
      websocketUrl(undefined, override, "http://localhost:3000"),
    );
});
