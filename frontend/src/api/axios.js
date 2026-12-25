import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// Response Interceptor
api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    // Request config not available
    if (!originalRequest) {
      return Promise.reject(error);
    }

    // Do not refresh authentication requests
    const isLoginRequest =
      originalRequest.url?.includes("/auth/login");

    const isRefreshRequest =
      originalRequest.url?.includes("/auth/refresh");

    // Login or refresh request failed
    if (isLoginRequest || isRefreshRequest) {
      return Promise.reject(error);
    }

    // Access Token Expired / Invalid
    if (
      error.response?.status === 401 &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;

      try {
        // Request new access token
        await api.post("/auth/refresh");

        // Retry original request
        return api(originalRequest);
      } catch (refreshError) {
        // Refresh token expired / invalid
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;