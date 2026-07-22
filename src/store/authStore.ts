import { create } from "zustand";
import { authAPI } from "@/lib/api";

interface User {
  _id: string;
  name: string;
  email: string;
  role: "admin" | "creator" | "attendee";
  image: string;
  token: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  login: (email: string, password: string) => Promise<void>;
  register: (data: {
    name: string;
    email: string;
    password: string;
    role: string;
  }) => Promise<void>;
  demoLogin: (role: string) => Promise<void>;
  googleLogin: (data: {
    email: string;
    name: string;
    googleId: string;
    image?: string;
  }) => Promise<void>;
  logout: () => void;
  loadUser: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,

  setUser: (user) => set({ user, isAuthenticated: !!user }),

  login: async (email, password) => {
    const { data } = await authAPI.login({ email, password });
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data));
    set({ user: data, isAuthenticated: true });
  },

  register: async (registerData) => {
    const { data } = await authAPI.register(registerData);
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data));
    set({ user: data, isAuthenticated: true });
  },

  demoLogin: async (role) => {
    const { data } = await authAPI.demo(role);
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data));
    set({ user: data, isAuthenticated: true });
  },

  googleLogin: async (googleData) => {
    const { data } = await authAPI.googleLogin(googleData);
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data));
    set({ user: data, isAuthenticated: true });
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    set({ user: null, isAuthenticated: false });
  },

  loadUser: async () => {
    try {
      const storedUser = localStorage.getItem("user");
      const token = localStorage.getItem("token");
      if (storedUser && token) {
        const userData = JSON.parse(storedUser);
        set({ user: userData, isAuthenticated: true, isLoading: false });
      } else {
        set({ isLoading: false });
      }
    } catch {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      set({ isLoading: false });
    }
  },
}));
