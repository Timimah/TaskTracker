import axiosInstance from "./axios";

export const usersAPI = {
  // Get all users (Manager only)
  getUsers: async () => {
    const response = await axiosInstance.get("/users/");
    // Return the data array directly
    return response.data;
  },

  // Promote user to Manager
  promoteUser: async (userId) => {
    const response = await axiosInstance.post(`/users/${userId}/promote/`);
    return response.data;
  },

  // Demote user to Member
  demoteUser: async (userId) => {
    const response = await axiosInstance.post(`/users/${userId}/demote/`);
    return response.data;
  },
};
