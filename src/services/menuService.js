import api from "./api";

// query can include: search, category (category _id), minPrice, maxPrice
export const getMenuItems = async (query = {}) => {
  const { data } = await api.get("/menu", { params: query });
  return data.data;
};

export const getMenuItemById = async (id) => {
  const { data } = await api.get(`/menu/${id}`);
  return data.data;
};

/**
 * createMenuItem — accepts a FormData object.
 *
 * IMPORTANT: do NOT pass a Content-Type header here.
 * When axios detects FormData it automatically sets
 * "Content-Type: multipart/form-data; boundary=<...>" with the
 * correct boundary string. Setting it manually would omit the
 * boundary and the backend would fail to parse the body.
 */
export const createMenuItem = async (formData) => {
  const { data } = await api.post("/menu", formData);
  return data.data;
};

/**
 * updateMenuItem — same FormData convention as createMenuItem.
 * If no new image file was appended to the FormData the backend
 * simply keeps the existing imageUrl unchanged.
 */
export const updateMenuItem = async (id, formData) => {
  const { data } = await api.put(`/menu/${id}`, formData);
  return data.data;
};

export const deleteMenuItem = async (id) => {
  const { data } = await api.delete(`/menu/${id}`);
  return data;
};
