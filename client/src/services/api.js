import axios from "axios";

export const API_ORIGIN = (import.meta.env.VITE_API_URL || "").replace(
  /\/api\/?$/,
  "",
);

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  timeout: 12000,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("academy_admin_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && error.config?.url !== "/auth/login") {
      localStorage.removeItem("academy_admin_token");
      window.dispatchEvent(new Event("academy:unauthorized"));
    }
    return Promise.reject(error);
  },
);

export function assetUrl(path) {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;
  return `${API_ORIGIN}${path.startsWith("/") ? path : `/${path}`}`;
}

export function getErrorMessage(error, fallback = "Ինչ-որ բան սխալ գնաց։") {
  return error.response?.data?.message || error.message || fallback;
}

export default api;
