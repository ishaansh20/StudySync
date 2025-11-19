import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

/**
 * Create axios instance with default config
 */
const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Request interceptor to add auth token
 */
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Response interceptor to handle errors
 */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid - only redirect if not already on login/register page
      const currentPath = window.location.pathname;
      if (
        currentPath !== "/login" &&
        currentPath !== "/register" &&
        currentPath !== "/"
      ) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (data) => api.post("/auth/register", data),
  login: (data) => api.post("/auth/login", data),
  getMe: () => api.get("/auth/me"),
  updateProfile: (data) => api.put("/auth/profile", data),
};

// AI API
export const aiAPI = {
  analyzeWeakness: (data) => api.post("/ai/weakness-detector", data),
  generateStudyPlan: (data) => api.post("/ai/study-plan", data),
  generateFlashcards: (formData) =>
    api.post("/ai/generate-flashcards", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  generateMockTest: (data) => api.post("/ai/generate-mock-test", data),
};

// Planner API
export const plannerAPI = {
  getPlanner: (date) => api.get(`/planner${date ? `?date=${date}` : ""}`),
  createPlanner: (data) => api.post("/planner", data),
  updatePlanner: (id, data) => api.put(`/planner/${id}`, data),
  deletePlanner: (id) => api.delete(`/planner/${id}`),
};

// Flashcards API
export const flashcardsAPI = {
  getFlashcards: (params) => api.get("/flashcards", { params }),
  createFlashcard: (data) => api.post("/flashcards", data),
  updateFlashcard: (id, data) => api.put(`/flashcards/${id}`, data),
  deleteFlashcard: (id) => api.delete(`/flashcards/${id}`),
};

// Mock Tests API
export const mockTestsAPI = {
  getMockTests: (params) => api.get("/mock-tests", { params }),
  getMockTestById: (id) => api.get(`/mock-tests/${id}`),
  createMockTest: (data) => api.post("/mock-tests", data),
  submitMockTest: (id, data) => api.post(`/mock-tests/${id}/submit`, data),
};

// Progress API
export const progressAPI = {
  getProgress: (params) => api.get("/progress", { params }),
  updateProgress: (data) => api.post("/progress", data),
  getWeeklyStats: () => api.get("/progress/weekly-stats"),
};

export default api;
