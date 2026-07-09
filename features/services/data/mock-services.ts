import type { Service } from "@/features/services/types/service";

export const mockServices: Service[] = [
  {
    id: "1",
    name: "payments-api",
    environment: "PRODUCTION",
    description: "Handles payment authorization and checkout processing.",
    createdAt: "Jun 20, 2026",
  },
  {
    id: "2",
    name: "frontend-web",
    environment: "PRODUCTION",
    description: "Main customer-facing web application.",
    createdAt: "Jan 15, 2026",
  },
  {
    id: "3",
    name: "auth-service",
    environment: "STAGING",
    description: "User authentication, session management, and JWT handling.",
    createdAt: "Mar 2, 2026",
  },
  {
    id: "4",
    name: "notification-worker",
    environment: "PRODUCTION",
    description:
      "Asynchronous worker processing email and SMS notifications.",
    createdAt: "Jul 11, 2026",
  },
];
