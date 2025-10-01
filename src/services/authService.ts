import api from "./apiClient";

export function login(data: Record<string, any>) {
  return api.post<LoginResponse>("/auth/login", data);
}
