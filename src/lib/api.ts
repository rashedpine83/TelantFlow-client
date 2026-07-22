import axios from "axios";
import { API_URL } from "./config";

const api = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      if (
        typeof window !== "undefined" &&
        !window.location.pathname.includes("/login")
      ) {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  },
);

export default api;

export const authAPI = {
  register: (data: any) => api.post("/auth/register", data),
  login: (data: any) => api.post("/auth/login", data),
  demo: (role: string) => api.post("/auth/demo", { role }),
  googleLogin: (data: any) => api.post("/auth/google", data),
  getMe: () => api.get("/auth/me"),
  checkAdmin: () => api.get("/auth/check-admin"),
};

export const eventsAPI = {
  getAll: (params?: any) => api.get("/events", { params }),
  getById: (id: string) => api.get(`/events/${id}`),
  create: (data: any) => api.post("/events", data),
  update: (id: string, data: any) => api.put(`/events/${id}`, data),
  delete: (id: string) => api.delete(`/events/${id}`),
  getCategories: () => api.get("/events/categories/all"),
};

export const bookingsAPI = {
  create: (data: any) => api.post("/bookings", data),
  confirm: (id: string) => api.put(`/bookings/${id}/confirm`),
  getMy: () => api.get("/bookings/my"),
  getAll: () => api.get("/bookings"),
  cancel: (id: string) => api.put(`/bookings/${id}/cancel`),
};

export const aiAPI = {
  generateContent: (data: any) => api.post("/ai/generate-content", data),
  getRecommendations: (data: any) => api.post("/ai/recommendations", data),
  chat: (data: any) => api.post("/ai/chat", data),
  analyzeTrends: () => api.get("/ai/analyze-trends"),
};

export const uploadAPI = {
  uploadImage: (data: any) => api.post("/upload/image", data),
};
