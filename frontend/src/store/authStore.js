import { create } from "zustand";
import { authAPI } from "../api/auth";
import axiosInstance from "../api/axios";

const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem("user")) || null,
  token: localStorage.getItem("access_token") || null,
  isAuthenticated: !!localStorage.getItem("access_token"),
  loading: false,
  error: null,

  // Register new user
  register: async (userData) => {
    set({ loading: true, error: null });
    try {
      await authAPI.register(userData);

      // After registration, automatically login
      const tokens = await authAPI.login({
        username: userData.username,
        password: userData.password,
      });

      localStorage.setItem("access_token", tokens.access);
      localStorage.setItem("refresh_token", tokens.refresh);

      // Fetch user profile to get role
      const userResponse = await axiosInstance.get("/users/me/");
      const user = userResponse.data;

      localStorage.setItem("user", JSON.stringify(user));

      set({
        user,
        token: tokens.access,
        isAuthenticated: true,
        loading: false,
      });

      return { success: true };
    } catch (error) {
      const errorMessage =
        error.response?.data?.username?.[0] ||
        error.response?.data?.email?.[0] ||
        error.response?.data?.password?.[0] ||
        "Registration failed. Please try again.";

      set({ error: errorMessage, loading: false });
      return { success: false, error: errorMessage };
    }
  },

  // Login user
  login: async (credentials) => {
    set({ loading: true, error: null });
    try {
      // Get JWT tokens
      const tokens = await authAPI.login(credentials);

      localStorage.setItem("access_token", tokens.access);
      localStorage.setItem("refresh_token", tokens.refresh);

      // Fetch user profile to get role
      const userResponse = await axiosInstance.get("/users/me/");
      const user = userResponse.data;

      console.log("User logged in:", user); // Debug log

      localStorage.setItem("user", JSON.stringify(user));

      set({
        user,
        token: tokens.access,
        isAuthenticated: true,
        loading: false,
      });

      return { success: true, user };
    } catch (error) {
      console.error("Login error:", error); // Debug log
      const errorMessage =
        error.response?.data?.detail || "Invalid credentials";
      set({ error: errorMessage, loading: false });
      return { success: false, error: errorMessage };
    }
  },

  // Logout user
  logout: () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("user");

    set({
      user: null,
      token: null,
      isAuthenticated: false,
      error: null,
    });
  },

  // Clear error
  clearError: () => set({ error: null }),
}));

export default useAuthStore;
