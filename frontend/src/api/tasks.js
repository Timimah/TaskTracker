import axiosInstance from './axios';

export const tasksAPI = {
  // Get all tasks
  getTasks: async (allTasks = false) => {
    const url = allTasks ? '/tasks/?all=true' : '/tasks/';
    const response = await axiosInstance.get(url);
    return response.data;
  },

  // Get single task
  getTask: async (id) => {
    const response = await axiosInstance.get(`/tasks/${id}/`);
    return response.data;
  },

  // Create task
  createTask: async (taskData) => {
    const response = await axiosInstance.post('/tasks/', taskData);
    return response.data;
  },

  // Update task
  updateTask: async (id, taskData) => {
    const response = await axiosInstance.put(`/tasks/${id}/`, taskData);
    return response.data;
  },

  // Partial update task
  patchTask: async (id, taskData) => {
    const response = await axiosInstance.patch(`/tasks/${id}/`, taskData);
    return response.data;
  },

  // Delete task
  deleteTask: async (id) => {
    const response = await axiosInstance.delete(`/tasks/${id}/`);
    return response.data;
  },
};