import axios, { AxiosError, type InternalAxiosRequestConfig } from "axios";
import { useAuthStore } from "../stores/authStore";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL + "/api",
  headers: {
    "x-api-key": import.meta.env.VITE_API_KEY,
  },
});

api.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const { auth } = useAuthStore.getState();

    if (auth?.accessToken) {
      config.headers["Authorization"] = `Bearer ${auth.accessToken}`;
      config.headers["Accept"] = "application/json";
      if (!config.headers["Content-Type"]) {
        config.headers["Content-Type"] = "application/json; charset=utf-8";
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error: AxiosError<ApiErrorResponse>) => {
    return Promise.reject(error);
  }
);

export default api;
