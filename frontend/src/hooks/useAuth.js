import { useAuthStore } from "../store";

/**
 * Custom hook to access auth state and methods
 */
export const useAuth = () => {
  const { user, token, isAuthenticated, setAuth, updateUser, logout } =
    useAuthStore();

  return {
    user,
    token,
    isAuthenticated,
    setAuth,
    updateUser,
    logout,
  };
};
