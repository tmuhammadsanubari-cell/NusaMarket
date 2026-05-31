import { create } from "zustand";
import Cookies from "js-cookie";
import api from "@/lib/api";
import type { User, LoginPayload, RegisterPayload } from "@/types";

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;

  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => Promise<void>;
  fetchUser: () => Promise<void>;
  setUser: (user: User | null) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: true,
  isAuthenticated: false,

  login: async (payload) => {
    const { data } = await api.post("/auth/login", payload);
    const { access_token, user } = data.data;
    Cookies.set("access_token", access_token, { expires: 7 });
    set({ user, isAuthenticated: true, isLoading: false });
  },

  register: async (payload) => {
    const { data } = await api.post("/auth/register", payload);
    const { access_token, user } = data.data;
    Cookies.set("access_token", access_token, { expires: 7 });
    set({ user, isAuthenticated: true, isLoading: false });
  },

  logout: async () => {
    try {
      await api.post("/auth/logout");
    } catch {
      // silently fail
    }
    Cookies.remove("access_token");
    set({ user: null, isAuthenticated: false, isLoading: false });
  },

  fetchUser: async () => {
    const token = Cookies.get("access_token");
    if (!token) {
      set({ user: null, isAuthenticated: false, isLoading: false });
      return;
    }
    try {
      const { data } = await api.get("/auth/me");
      set({ user: data.data, isAuthenticated: true, isLoading: false });
    } catch {
      Cookies.remove("access_token");
      set({ user: null, isAuthenticated: false, isLoading: false });
    }
  },

  setUser: (user) => {
    set({ user, isAuthenticated: !!user, isLoading: false });
  },
}));
