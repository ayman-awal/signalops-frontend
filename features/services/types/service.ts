export type Environment = "PRODUCTION" | "STAGING";

export interface Service {
  id: string;
  name: string;
  environment: Environment;
  description: string;
  createdAt: string;
  createdAtIso: string;
}

export interface CreateServiceRequest {
  name: string;
  description: string;
  environment: Environment;
}

export interface MonitoredServiceResponse {
  id: number;
  name: string;
  description: string | null;
  environment: Environment;
  webhookUrl: string;
  webhookSecret: string;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateServiceRequest {
  name: string;
  description: string;
  environment: Environment;
}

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
