import axios from "axios";

const API_BASE_URL = "http://localhost:8000/api";

export const authAPI = {
  // Register new user
  register: async (userData) => {
    const response = await axios.post(`${API_BASE_URL}/users/`, userData);
    return response.data;
  },

  // Login user
  login: async (credentials) => {
    const response = await axios.post(
      `${API_BASE_URL.replace("/api", "")}/api/token/`,
      credentials
    );
    return response.data;
  },

  // Refresh token
  refreshToken: async (refreshToken) => {
    const response = await axios.post(
      `${API_BASE_URL.replace("/api", "")}/api/token/refresh/`,
      {
        refresh: refreshToken,
      }
    );
    return response.data;
  },
};
