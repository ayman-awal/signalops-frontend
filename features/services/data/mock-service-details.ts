import type { Environment } from "@/features/services/types/service";

export interface ServiceDetail {
  id: string;
  name: string;
  description: string;
  environment: Environment;
  webhookUrl: string;
  webhookSecret: string;
  createdAt: string;
  updatedAt: string;
}

const mockServiceDetails: Record<string, ServiceDetail> = {
  "1": {
    id: "1",
    name: "payments-api",
    description: "Handles payment authorization and checkout processing.",
    environment: "PRODUCTION",
    webhookUrl: "http://localhost:8080/api/webhooks/services/1/alerts",
    webhookSecret: "sig_K8sLm92pQx7aB3",
    createdAt: "Jun 20, 2026, 10:30 AM",
    updatedAt: "Jun 21, 2026, 2:15 PM",
  },
  "2": {
    id: "2",
    name: "frontend-web",
    description: "Main customer-facing web application.",
    environment: "PRODUCTION",
    webhookUrl: "http://localhost:8080/api/webhooks/services/2/alerts",
    webhookSecret: "sig_Qz4Rt88NpLk2Yb9",
    createdAt: "Jan 15, 2026, 9:00 AM",
    updatedAt: "Jan 20, 2026, 11:45 AM",
  },
  "3": {
    id: "3",
    name: "auth-service",
    description: "User authentication, session management, and JWT handling.",
    environment: "STAGING",
    webhookUrl: "http://localhost:8080/api/webhooks/services/3/alerts",
    webhookSecret: "sig_Hn3Wx17MqCv5Zt2",
    createdAt: "Mar 2, 2026, 8:15 AM",
    updatedAt: "Mar 5, 2026, 4:30 PM",
  },
  "4": {
    id: "4",
    name: "notification-worker",
    description:
      "Asynchronous worker processing email and SMS notifications.",
    environment: "PRODUCTION",
    webhookUrl: "http://localhost:8080/api/webhooks/services/4/alerts",
    webhookSecret: "sig_Bp9Ks62VfDn4Xr8",
    createdAt: "Jul 11, 2026, 7:00 AM",
    updatedAt: "Jul 12, 2026, 1:20 PM",
  },
};

export function getServiceDetail(id: string): ServiceDetail | undefined {
  return mockServiceDetails[id];
}
