# SignalOps Frontend

An incident management interface for monitoring services, investigating alerts, and tracking incidents through resolution. Built with Next.js, React, TypeScript, and shadcn/ui.

This repository contains the web application and its webhook test relay. It connects to a separate SignalOps backend for authentication, service access, incident persistence, webhook processing, and WebSocket events.

## Features

- **Dashboard** — monitored services, active and critical incidents, average time to resolution, recent incidents, and severity breakdown.
- **Service management** — create, edit, and delete services; distinguish production and staging environments; view and copy webhook credentials.
- **Incident investigation** — search, filter, sort, and paginate incidents; inspect details, actor-attributed timelines, and comments; acknowledge, investigate, and resolve incidents from the detail page.
- **Webhook testing** — send signed payloads from a service's test page, inspect HTTP responses, and retry an identical delivery to check duplicate handling.
- **Live notifications** — banners, an unread notification bell, links to incidents, read controls, automatic data refresh, and connection/reconnect status.
- **Account and navigation** — login, engineer signup, protected screens, profile menu with logout confirmation, and responsive desktop/mobile navigation.

See [current limitations](#current-limitations) for functionality that is still incomplete.

## Technology

| Area            | Implementation                                                  |
| --------------- | --------------------------------------------------------------- |
| Application     | Next.js 16 App Router, React 19, TypeScript                     |
| UI              | Tailwind CSS 4, shadcn/ui with Base UI primitives, Lucide icons |
| Server state    | TanStack Query                                                  |
| REST client     | Axios with a Bearer-token request interceptor                   |
| Forms           | React Hook Form and Zod                                         |
| Live events     | Native WebSocket with `@stomp/stompjs`                          |
| Webhook signing | Browser Web Crypto API, HMAC-SHA256                             |
| Tests           | Node.js test runner with local HTTP fixtures                    |

## Getting started

### Requirements

- **Node.js 22.18 or later** and npm. The test scripts use Node's TypeScript stripping support.
- A running SignalOps backend reachable from both your browser and the Next.js server. The local example uses port `8080`.
- Backend REST CORS and WebSocket origin settings that allow your frontend origin, normally `http://localhost:3000`.

The frontend does not provision a database or start the backend. It can run locally without AWS when connected to a local backend.

### Install and run

From the repository root:

```sh
npm ci
cp .env.local.example .env.local
```

Edit `.env.local` to point to your backend:

```dotenv
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080
```

Start the application:

```sh
npm run dev
```

Open **http://localhost:3000**. The public landing page links to `/login` and `/register`. Create an account at `/register` or sign in with an existing backend account. Signup submits the `ENGINEER` role; service visibility and permissions are enforced by the backend.

## Configuration

| Variable                   | Required | Purpose                                                                                                                                                                      |
| -------------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_API_BASE_URL` | Yes      | Backend base URL for browser REST requests and, by default, the webhook relay. Use the backend origin, such as `http://localhost:8080`, without appending `/api`.            |
| `NEXT_PUBLIC_WS_URL`       | No       | Override for the native STOMP endpoint. Otherwise the app derives `/ws` from the API origin, converting HTTP to WS and HTTPS to WSS.                                         |
| `API_BASE_URL`             | No       | Server-only backend override for the webhook relay. Defaults to `NEXT_PUBLIC_API_BASE_URL`. The registered webhook URL must belong to the relay's configured backend origin. |

Example WebSocket override:

```dotenv
NEXT_PUBLIC_WS_URL=ws://localhost:8080/ws
```

Restart development after changing environment variables. `NEXT_PUBLIC_*` values are bundled into browser code at build time: configure them before a production build and rebuild when they change. They must not contain signing secrets, passwords, or other credentials.

`.env.local` is ignored by Git. The committed `.env.local.example` contains examples only. Webhook signing secrets are pasted into the test page; they do not need environment variables.

## Routes

| Route                                 | Purpose                                            |
| ------------------------------------- | -------------------------------------------------- |
| `/`                                   | Public landing page                                |
| `/login`                              | Sign in                                            |
| `/register`                           | Create an engineer account                         |
| `/dashboard`                          | Operational overview                               |
| `/services`                           | Service list, filtering, and management            |
| `/services/:id`                       | Service details and webhook credentials            |
| `/services/:id/test`                  | Signed webhook tester                              |
| `/incidents`                          | Incident list, filters, and summary                |
| `/incidents/:id`                      | Details, lifecycle actions, timeline, and comments |
| `POST /api/services/:id/test-webhook` | Next.js relay used by the test page                |

Dashboard, service, and incident screens use the shared authenticated application shell. The relay independently checks service access with the backend; the client-side route guard is not its authorization boundary.

## Test a webhook and notification

1. Sign in and open a service you can access.
2. Copy its webhook secret, then select **Test webhook**. You can also append `/test` to its URL, for example `/services/5/test`.
3. The webhook URL is prefilled. Paste the signing secret and edit the JSON payload.
4. To test live delivery, wait for **Live notifications connected**. The bell also shows connection status.
5. Select **Send alert**. With the completed backend, expect **HTTP 201** for a new delivery. Select **View incidents** to confirm persistence. A published incident event should produce a banner and one unread bell entry.
6. Select **Retry last delivery**. The original URL, signature, event ID, and payload are reused even after form edits. With backend event-ID deduplication, expect **HTTP 200**, the same receipt ID, and no additional incident or notification.
7. Select **Send alert** again for a new event ID. Identical payloads with different IDs represent separate deliveries and may create separate incidents.

The tester signs the exact UTF-8 payload in the browser and sends the signed delivery through the same-origin Next.js relay. The relay verifies service access using the login JWT, restricts forwarding to the registered webhook URL on the configured backend origin, and forwards the payload unchanged. It does not forward the JWT to the webhook endpoint or follow redirects. The signing secret stays in page memory.

These requests can create real incidents. HTTP acceptance and live notification delivery are separate results: notifications come from WebSocket events, not a successful test-page response.

See [Webhook testing](docs/webhook-testing.md) for incorrect-secret tests, malformed JSON, duplicate handling, and timeouts.

## Live notifications

The app authenticates with a JWT in the STOMP `CONNECT` frame's `Authorization` header and subscribes to:

```text
/topic/services/{serviceId}/incidents
```

Only services returned by the authenticated service API are subscribed. The backend must independently authorize connections, subscriptions, and event delivery. Supported events are `INCIDENT_CREATED`, `INCIDENT_UPDATED`, and `INCIDENT_STATUS_CHANGED`.

Events refresh incident lists/details/comments, services, and the dashboard. The global notification provider survives navigation, retries interrupted connections, and resynchronizes REST data on reconnect. The bell supports unread entries, **Mark all as read**, and manual reconnect. Logout clears the session and feed and closes the connection.

The webhook relay addresses HTTP CORS for test delivery. WebSockets still connect directly to the backend, so `/ws` and its allowed-origin configuration must be available separately.

See [Live notifications](docs/live-notifications.md) for the JSON event schema, authentication, subscription behavior, reconnection, and feed limits.

## Architecture

```mermaid
flowchart LR
    Browser["SignalOps browser UI"] -->|"REST + JWT"| Backend["SignalOps backend"]
    Browser -->|"JWT + signed test delivery"| Relay["Next.js webhook relay"]
    Relay -->|"Verify service access"| Backend
    Relay -->|"Unchanged payload + signature"| Backend
    Backend -->|"STOMP events over /ws"| Browser
```

```text
app/
  api/services/[id]/test-webhook/  Authenticated webhook relay route
  dashboard/                     Dashboard and loading/error boundaries
  incidents/                     Incident list and detail routes
  services/                      Service list, details, and webhook tester
  login/                         Login page
  register/                      Signup page
  globals.css                    Theme tokens and global styles
components/
  auth/                          Client-side route guard
  layout/                        App shell, navigation, and profile menu
  ui/                            Shared shadcn/ui components
features/
  auth/                          Authentication APIs, forms, and schemas
  dashboard/                     Summary API, metrics, and recent incidents
  incidents/                     APIs, lifecycle, comments, and timeline
  notifications/                 STOMP connection, validation, bell, banner
  services/                      Service CRUD, webhook UI, signing, relay logic
lib/
  api/                           Shared Axios client
  auth/                          Session storage, subscriptions, name formatting
  hooks/                         Persisted table page-size preference
providers/                       Query client and global notification provider
docs/                            Webhook and live-notification guides
```

Feature folders keep API calls, domain types, components, and supporting logic together. Pages assemble features; TanStack Query owns REST caching and invalidation. Shared UI primitives live in `components/ui`, with shadcn configuration in `components.json`.

Authentication tokens and user details are stored in browser `localStorage`, not HttpOnly cookies. Axios attaches the token to backend REST requests; the STOMP client uses it in CONNECT headers. Backend JWT validation and service permissions remain authoritative.

## Backend API expectations

| Method             | Endpoint                          | Purpose                      |
| ------------------ | --------------------------------- | ---------------------------- |
| POST               | `/api/auth/login`                 | Authenticate                 |
| POST               | `/api/auth/signup`                | Register                     |
| GET                | `/api/dashboard/summary`          | Dashboard data               |
| GET, POST          | `/api/monitored-services`         | List/create services         |
| GET, PATCH, DELETE | `/api/monitored-services/{id}`    | Read/update/delete a service |
| GET                | `/api/incidents`                  | Incident list                |
| GET                | `/api/incidents/{id}`             | Details and timeline         |
| PATCH              | `/api/incidents/{id}/acknowledge` | Acknowledge                  |
| PATCH              | `/api/incidents/{id}/investigate` | Start investigation          |
| PATCH              | `/api/incidents/{id}/resolve`     | Resolve                      |
| GET, POST          | `/api/incidents/{id}/comments`    | Read/add comments            |

Service responses must include the registered `webhookUrl`. The tester uses that URL rather than constructing an ingestion endpoint. The backend owns signature verification, payload validation, event-ID deduplication, incident creation, and transaction-safe event publishing.

## Commands and verification

| Command                      | Purpose                                                                                                                           |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `npm run dev`                | Start development                                                                                                                 |
| `npm run lint`               | Run ESLint                                                                                                                        |
| `npm run test:webhook`       | Test signing, payload forwarding, retries, relay authorization, target restrictions, and HTTP errors against a local fake backend |
| `npm run test:notifications` | Test event validation, metadata filtering, labels, and WebSocket URL configuration                                                |
| `npm run build`              | Create a production build and check TypeScript                                                                                    |
| `npm run start`              | Serve an existing production build                                                                                                |

Before submitting a change:

```sh
npm run lint
npm run test:webhook
npm run test:notifications
npm run build
```

The automated tests do not validate a running Spring backend or database. There is no committed browser end-to-end test suite; verify the complete webhook/notification workflow against your backend using the steps above.

## Production setup

Set public API and WebSocket URLs before building, then run:

```sh
npm ci
npm run build
npm run start
```

Deploy with a Next.js server runtime that supports Node.js Route Handlers. A static-only export cannot serve the webhook relay. The build uses `next/font/google` for Geist, so the build environment needs access to the font files or an existing cache.

Use HTTPS for the frontend and API, with WSS for WebSockets. The REST API and WebSocket endpoint must be reachable from users' browsers, and the relay's backend from the Next.js server. Configure allowed origins for both backend REST and WebSocket handshakes. The registered webhook origin must match the backend origin used by the relay.

## Troubleshooting

| Symptom                                   | What to check                                                                                                                                             |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Dashboard or services fail to load        | `NEXT_PUBLIC_API_BASE_URL`, backend availability, session validity, and REST CORS settings.                                                               |
| A service is absent or returns 403        | Backend service permissions. This frontend has no membership-management screen.                                                                           |
| Tester returns a relay 409                | The registered webhook URL belongs to a different backend origin than the relay configuration.                                                            |
| Tester reports no backend response or 502 | Backend reachability from the Next.js server, URL configuration, and timeouts.                                                                            |
| Webhook is rejected with 401              | The signing secret for that service. A session-expired message instead means the relay's access check needs a fresh login.                                |
| Webhook accepted but no banner appears    | Bell connection status, `/ws` availability, WebSocket allowed origins, and backend event publishing. HTTP acceptance does not confirm WebSocket delivery. |
| Signing is unavailable                    | Use HTTPS or localhost so browser Web Crypto is available.                                                                                                |
| Public environment changes have no effect | Restart development, or rebuild and restart production.                                                                                                   |

## Current limitations

- Incident-table dropdown actions are placeholders that log to the console. Open an incident by its title or row and use the detail page for lifecycle transitions.
- The dashboard severity breakdown uses `recentIncidents`, not the complete active-incident population.
- The incident-list resolved summary counts all resolved incidents returned by the API even though its description says “Last 7 days.”
- List filtering, sorting, pagination, and incident-list summaries operate on records loaded by the frontend; they are not server-side paginated queries.
- Notifications are memory-only, retain up to 50 entries, and deduplicate the most recent 1,000 event IDs. Reloading clears the feed. Reconnection refreshes REST data but cannot reconstruct every missed event.
- Live delivery depends on the deployed backend. Its in-memory broker does not provide cross-instance fan-out or durable replay.
- There is no incident-deletion control or membership-administration interface in this frontend.

## Development notes

Follow [AGENTS.md](AGENTS.md) when working in this repository. This project uses Next.js 16; consult the relevant guides in `node_modules/next/dist/docs/` before changing framework behavior. Keep API contracts and domain logic in their existing feature folders, reuse shared UI components, and document webhook or live-event contract changes in `docs/`.
