export type Environment = "PRODUCTION" | "STAGING";

export interface Service {
  id: string;
  name: string;
  environment: Environment;
  description: string;
  createdAt: string;
}
