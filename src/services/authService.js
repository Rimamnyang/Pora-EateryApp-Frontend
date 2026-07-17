import api from "./api";

export const signup = async ({ name, email, password, phone }) => {
  const { data } = await api.post("/auth/signup", { name, email, password, phone });
  return data.data; // { token, user }
};

export const login = async ({ email, password }) => {
  const { data } = await api.post("/auth/login", { email, password });
  return data.data; // { token, user }
};

export const getProfile = async () => {
  const { data } = await api.get("/users/profile");
  return data.data;
};

export const updateProfile = async (updates) => {
  const { data } = await api.put("/users/profile", updates);
  return data.data;
};
