import { apiClient } from "@/lib/api/client";

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  tokenType: string;
  user: {
    id: number;
    name: string;
    email: string;
    role: string;
  };
}

export async function loginUser(
  credentials: LoginCredentials
): Promise<LoginResponse> {
  const response = await apiClient.post<LoginResponse>(
    "/api/auth/login",
    credentials
  );
  return response.data;
}

export interface SignupCredentials {
  name: string;
  email: string;
  password: string;
  role: string;
}

export async function registerUser(
  credentials: SignupCredentials
): Promise<LoginResponse> {
  const response = await apiClient.post<LoginResponse>(
    "/api/auth/signup",
    credentials
  );
  return response.data;
}
