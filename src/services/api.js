import axios from "axios";

// VITE_API_URL is set in .env (see .env.example). Falls back to localhost
// for local development if it's not set.
const baseURL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({ baseURL });

// Attach the JWT (if we have one) to every outgoing request automatically,
// so individual service functions never have to think about auth headers.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("eatery_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// If the backend ever responds 401 (expired/invalid token), clear local
// auth state so the UI doesn't sit in a broken "logged in" state.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("eatery_token");
      localStorage.removeItem("eatery_user");
    }
    return Promise.reject(error);
  }
);

export default api;
