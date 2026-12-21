import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { once } from "node:events";
import { createServer } from "node:http";
import test from "node:test";
import { prepareWebhookDelivery } from "./webhook-delivery.ts";
import { relayWebhookTest } from "./webhook-test-relay.ts";

const secret = "test-key-for-local-fake-receiver";
const body = '{\n  "message": "Payment € timeout", "severity": "HIGH"\n}\n';

async function receiver(t) {
  const requests = [];
  const events = new Map();
  const server = createServer(async (request, response) => {
    if (request.method === "GET") {
      response.setHeader("Content-Type", "application/json");
      if (request.headers.authorization !== "Bearer test-session") {
        response.writeHead(403);
        return response.end("{}");
      }
      return response.end(
        JSON.stringify({
          id: 4,
          webhookUrl: `http://127.0.0.1:${server.address().port}/webhook`,
        }),
      );
    }
    const chunks = [];
    for await (const chunk of request) chunks.push(chunk);
    const bytes = Buffer.concat(chunks);
    requests.push({ bytes, headers: request.headers });
    response.setHeader("Content-Type", "application/json");
    const signature = `sha256=${createHmac("sha256", secret).update(bytes).digest("hex")}`;
    if (request.headers["x-signalops-signature"] !== signature) {
      response.writeHead(401);
      return response.end('{"message":"Invalid signature"}');
    }
    try {
      JSON.parse(bytes.toString("utf8"));
    } catch {
      response.writeHead(400);
      return response.end('{"message":"Invalid JSON"}');
    }
    const id = request.headers["x-signalops-event-id"];
    const existing = events.get(id);
    const receipt = existing ?? {
      id: events.size + 1,
      serviceId: 4,
      verified: true,
    };
    events.set(id, receipt);
    response.writeHead(existing ? 200 : 201);
    response.end(JSON.stringify(receipt));
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(
    () =>
      new Promise((resolve) => {
        server.close(resolve);
        server.closeAllConnections();
      }),
  );
  const backend = `http://127.0.0.1:${server.address().port}`;
  const relay = (delivery, authorization = "Bearer test-session") =>
    relayWebhookTest(
      new Request("http://localhost/api/services/4/test-webhook", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: authorization,
        },
        body: JSON.stringify(delivery),
      }),
      "4",
      backend,
    );
  return {
    url: `http://127.0.0.1:${server.address().port}/webhook`,
    requests,
    events,
    relay,
    send: async (delivery) => {
      const response = await relay(delivery);
      assert.equal(response.status, 200);
      return response.json();
    },
  };
}

test("signs and sends exact UTF-8 text without a JWT or signing secret in the request", async (t) => {
  const { url, requests, send } = await receiver(t);
  const delivery = await prepareWebhookDelivery(url, secret, body);
  const result = await send(delivery);
  assert.equal(result.status, 201);
  assert.equal(result.ok, true);
  assert.equal(JSON.parse(result.body).verified, true);
  assert.deepEqual(requests[0].bytes, Buffer.from(body, "utf8"));
  assert.equal(requests[0].headers.authorization, undefined);
  assert.equal(requests[0].headers["x-signalops-source"], "SignalOps-Demo");
  assert.equal(JSON.stringify(requests[0]).includes(secret), false);
});

test("retries reuse signed bytes and event ID; identical new alerts get separate IDs", async (t) => {
  const { url, requests, events, send } = await receiver(t);
  const first = await prepareWebhookDelivery(url, secret, body);
  const accepted = await send(first);
  const repeated = await send(first);
  assert.equal(repeated.status, 200);
  assert.equal(JSON.parse(accepted.body).id, JSON.parse(repeated.body).id);
  assert.deepEqual(requests[0], requests[1]);
  const next = await prepareWebhookDelivery(url, secret, body);
  assert.notEqual(next.eventId, first.eventId);
  assert.equal((await send(next)).status, 201);
  assert.equal(events.size, 2);
});

test("preserves actual backend rejection statuses and allows malformed payload testing", async (t) => {
  const { url, events, send } = await receiver(t);
  assert.equal(
    (await send(await prepareWebhookDelivery(url, "incorrect", body))).status,
    401,
  );
  assert.equal(
    (await send(await prepareWebhookDelivery(url, secret, "{ invalid JSON")))
      .status,
    400,
  );
  assert.equal(events.size, 0);
});

test("relay requires backend authorization and refuses arbitrary URLs before forwarding a webhook", async (t) => {
  const { url, relay, requests } = await receiver(t);
  const delivery = await prepareWebhookDelivery(url, secret, body);
  assert.equal((await relay(delivery, "")).status, 401);
  assert.equal((await relay(delivery, "Bearer unauthorized")).status, 403);
  assert.equal(
    (
      await relay({
        ...delivery,
        url: "http://169.254.169.254/latest/meta-data/",
      })
    ).status,
    400,
  );
  assert.equal(
    (await relay({ ...delivery, signature: "invalid" })).status,
    400,
  );
  assert.equal(requests.length, 0);
});

test("rejects invalid endpoints and missing secrets before sending", async () => {
  for (const url of [
    "invalid",
    "file:///tmp/test",
    "https://user:password@example.test/webhook",
  ]) {
    await assert.rejects(prepareWebhookDelivery(url, secret, body));
  }
  await assert.rejects(
    prepareWebhookDelivery("http://localhost/webhook", "", body),
    /secret/,
  );
});
