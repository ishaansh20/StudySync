import { create } from "zustand";
import { persist } from "zustand/middleware";

/**
 * Authentication Store
 */
export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      // Initialize from localStorage
      initialize: () => {
        const token = localStorage.getItem("token");
        const userStr = localStorage.getItem("user");
        if (token && userStr) {
          try {
            const user = JSON.parse(userStr);
            set({ user, token, isAuthenticated: true });
          } catch (error) {
            console.error("Error parsing user data:", error);
            localStorage.removeItem("token");
            localStorage.removeItem("user");
          }
        }
      },

      setAuth: (user, token) => {
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));
        set({ user, token, isAuthenticated: true });
      },

      updateUser: (userData) => {
        set((state) => {
          const updatedUser = { ...state.user, ...userData };
          localStorage.setItem("user", JSON.stringify(updatedUser));
          return { user: updatedUser };
        });
      },

      logout: () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        set({ user: null, token: null, isAuthenticated: false });
      },
    }),
    {
      name: "auth-storage",
    }
  )
);

/**
 * UI Store
 */
export const useUIStore = create((set) => ({
  isSidebarOpen: true,
  toggleSidebar: () =>
    set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  closeSidebar: () => set({ isSidebarOpen: false }),
  openSidebar: () => set({ isSidebarOpen: true }),
}));

/**
 * Planner Store
 */
export const usePlannerStore = create((set) => ({
  planners: [],
  currentDate: new Date(),

  setPlanners: (planners) => set({ planners }),

  addPlanner: (planner) =>
    set((state) => ({ planners: [planner, ...state.planners] })),

  updatePlanner: (id, updatedData) =>
    set((state) => ({
      planners: state.planners.map((p) =>
        p._id === id ? { ...p, ...updatedData } : p
      ),
    })),

  deletePlanner: (id) =>
    set((state) => ({
      planners: state.planners.filter((p) => p._id !== id),
    })),

  setCurrentDate: (date) => set({ currentDate: date }),
}));

/**
 * Flashcards Store
 */
export const useFlashcardsStore = create((set) => ({
  flashcards: [],
  currentFlashcard: null,

  setFlashcards: (flashcards) => set({ flashcards }),

  setCurrentFlashcard: (flashcard) => set({ currentFlashcard: flashcard }),

  addFlashcard: (flashcard) =>
    set((state) => ({ flashcards: [flashcard, ...state.flashcards] })),

  updateFlashcard: (id, updatedData) =>
    set((state) => ({
      flashcards: state.flashcards.map((f) =>
        f._id === id ? { ...f, ...updatedData } : f
      ),
    })),

  deleteFlashcard: (id) =>
    set((state) => ({
      flashcards: state.flashcards.filter((f) => f._id !== id),
    })),
}));

/**
 * Progress Store
 */
export const useProgressStore = create((set) => ({
  progressData: [],
  weeklyStats: null,

  setProgressData: (data) => set({ progressData: data }),

  setWeeklyStats: (stats) => set({ weeklyStats: stats }),

  addProgress: (progress) =>
    set((state) => ({ progressData: [progress, ...state.progressData] })),
}));

/**
 * Pomodoro Timer Store
 */
export const usePomodoroStore = create((set) => ({
  focusTime: 25,
  breakTime: 5,
  isActive: false,
  timeLeft: 25 * 60,
  mode: "focus", // 'focus' or 'break'
  sessionsCompleted: 0,

  setFocusTime: (minutes) =>
    set({ focusTime: minutes, timeLeft: minutes * 60 }),

  setBreakTime: (minutes) => set({ breakTime: minutes }),

  startTimer: () => set({ isActive: true }),

  pauseTimer: () => set({ isActive: false }),

  resetTimer: () =>
    set((state) => ({
      isActive: false,
      timeLeft:
        state.mode === "focus" ? state.focusTime * 60 : state.breakTime * 60,
    })),

  tick: () =>
    set((state) => {
      if (state.timeLeft > 0) {
        return { timeLeft: state.timeLeft - 1 };
      } else {
        // Switch modes
        const newMode = state.mode === "focus" ? "break" : "focus";
        const newTime =
          newMode === "focus" ? state.focusTime * 60 : state.breakTime * 60;
        const newSessions =
          state.mode === "focus"
            ? state.sessionsCompleted + 1
            : state.sessionsCompleted;

        return {
          mode: newMode,
          timeLeft: newTime,
          isActive: false,
          sessionsCompleted: newSessions,
        };
      }
    }),
}));
