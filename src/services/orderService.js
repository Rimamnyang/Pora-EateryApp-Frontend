import api from "./api";

export const createOrder = async ({ items, deliveryAddress }) => {
  const { data } = await api.post("/orders", { items, deliveryAddress });
  return data.data;
};

export const getMyOrders = async () => {
  const { data } = await api.get("/orders/my-orders");
  return data.data;
};

export const getAllOrders = async () => {
  const { data } = await api.get("/orders");
  return data.data;
};

export const getOrderById = async (id) => {
  const { data } = await api.get(`/orders/${id}`);
  return data.data;
};

export const updateOrderStatus = async (id, status) => {
  const { data } = await api.patch(`/orders/${id}/status`, { status });
  return data.data;
};
