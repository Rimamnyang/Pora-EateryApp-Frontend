import { createContext, useState, useEffect } from "react";
import * as authService from "../services/authService";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // true while we check localStorage on first load

  // On first mount, restore session from localStorage if a token exists.
  useEffect(() => {
    const storedUser = localStorage.getItem("eatery_user");
    const storedToken = localStorage.getItem("eatery_token");
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const persistSession = (token, userData) => {
    localStorage.setItem("eatery_token", token);
    localStorage.setItem("eatery_user", JSON.stringify(userData));
    setUser(userData);
  };

  const login = async (credentials) => {
    const { token, user: userData } = await authService.login(credentials);
    persistSession(token, userData);
    return userData;
  };

  const signup = async (payload) => {
    const { token, user: userData } = await authService.signup(payload);
    persistSession(token, userData);
    return userData;
  };

  const logout = () => {
    localStorage.removeItem("eatery_token");
    localStorage.removeItem("eatery_user");
    setUser(null);
  };

  const updateUser = (updates) => {
    const updated = { ...user, ...updates };
    localStorage.setItem("eatery_user", JSON.stringify(updated));
    setUser(updated);
  };

  const value = {
    user,
    isAuthenticated: !!user,
    isAdmin: user?.role === "admin",
    loading,
    login,
    signup,
    logout,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
