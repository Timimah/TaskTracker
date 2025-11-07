import { create } from 'zustand';
import { tasksAPI } from '../api/tasks';

const useTaskStore = create((set, get) => ({
  tasks: [],
  loading: false,
  error: null,

  // Fetch all tasks
  fetchTasks: async (allTasks = false) => {
    set({ loading: true, error: null });
    try {
      const response = await tasksAPI.getTasks(allTasks);
      const tasks = response.results || response;
      set({ tasks, loading: false });
    } catch (error) {
      set({
        error: error.response?.data?.detail || 'Failed to fetch tasks',
        loading: false
      });
    }
  },

  // Create new task
  createTask: async (taskData) => {
    set({ loading: true, error: null });
    try {
      const newTask = await tasksAPI.createTask(taskData);
      set((state) => ({
        tasks: [newTask, ...state.tasks],
        loading: false,
      }));
      return { success: true, task: newTask };
    } catch (error) {
      const errorMessage = error.response?.data?.detail || 'Failed to create task';
      set({ error: errorMessage, loading: false });
      return { success: false, error: errorMessage };
    }
  },

  // Update task
  updateTask: async (id, taskData) => {
    set({ loading: true, error: null });
    try {
      const updatedTask = await tasksAPI.updateTask(id, taskData);
      set((state) => ({
        tasks: state.tasks.map((task) =>
          task.id === id ? updatedTask : task
        ),
        loading: false,
      }));
      return { success: true, task: updatedTask };
    } catch (error) {
      const errorMessage = error.response?.data?.detail || 'Failed to update task';
      set({ error: errorMessage, loading: false });
      return { success: false, error: errorMessage };
    }
  },

  // Toggle task completion
  toggleTaskCompletion: async (id) => {
    const task = get().tasks.find((t) => t.id === id);
    if (!task) return;

    try {
      const updatedTask = await tasksAPI.patchTask(id, {
        is_completed: !task.is_completed,
      });
      set((state) => ({
        tasks: state.tasks.map((t) =>
          t.id === id ? updatedTask : t
        ),
      }));
      return { success: true };
    } catch (error) {
      set({ error: 'Failed to update task status' });
      return { success: false };
    }
  },

  // Delete task
  deleteTask: async (id) => {
    set({ loading: true, error: null });
    try {
      await tasksAPI.deleteTask(id);
      set((state) => ({
        tasks: state.tasks.filter((task) => task.id !== id),
        loading: false,
      }));
      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.detail || 'Failed to delete task';
      set({ error: errorMessage, loading: false });
      return { success: false, error: errorMessage };
    }
  },

  // Clear error
  clearError: () => set({ error: null }),
}));

export default useTaskStore;