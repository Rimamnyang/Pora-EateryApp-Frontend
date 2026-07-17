import { useEffect, useState } from "react";
import { getAllOrders, updateOrderStatus } from "../../services/orderService";
import StatusBadge from "../../components/StatusBadge";
import LoadingSpinner from "../../components/LoadingSpinner";

const STATUS_OPTIONS = ["Pending", "Preparing", "Out for Delivery", "Delivered", "Cancelled"];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const loadOrders = () => {
    setLoading(true);
    getAllOrders()
      .then(setOrders)
      .catch(() => setError("Could not load orders."))
      .finally(() => setLoading(false));
  };

  useEffect(loadOrders, []);

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(price);

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-NG", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

  const handleStatusChange = async (orderId, newStatus) => {
    setError("");
    setUpdatingId(orderId);
    try {
      const updated = await updateOrderStatus(orderId, newStatus);
      setOrders((prev) => prev.map((o) => (o._id === orderId ? { ...o, status: updated.status } : o)));
    } catch (err) {
      setError(err.response?.data?.message || "Could not update order status.");
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) return <LoadingSpinner label="Loading orders" />;

  return (
    <div>
      <h1 className="text-3xl font-semibold">Orders</h1>
      <p className="mt-1 text-muted">Update order status as meals move through the kitchen.</p>

      {error && (
        <div className="mt-6 rounded-lg border border-pepper/30 bg-pepper/5 px-4 py-3 text-sm text-pepper">
          {error}
        </div>
      )}

      <div className="mt-6 space-y-4">
        {orders.map((order) => (
          <div key={order._id} className="rounded-2xl border border-ink/10 bg-surface p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-semibold">#{order._id.slice(-6).toUpperCase()} — {order.user?.name || "Customer"}</p>
                <p className="text-xs text-muted">{order.user?.email} &middot; {formatDate(order.createdAt)}</p>
              </div>
              <StatusBadge status={order.status} />
            </div>

            <ul className="mt-3 space-y-1 text-sm text-muted">
              {order.items.map((item, idx) => (
                <li key={idx}>{item.menuItem?.name || "Item"} &times; {item.quantity}</li>
              ))}
            </ul>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-3">
              <div className="text-sm text-muted">
                <span>Deliver to: {order.deliveryAddress}</span>
                <span className="ml-4 font-semibold text-primary">{formatPrice(order.totalAmount)}</span>
              </div>

              <select
                value={order.status}
                disabled={updatingId === order._id}
                onChange={(e) => handleStatusChange(order._id, e.target.value)}
                className="rounded-full border border-ink/15 px-4 py-2 text-sm outline-none focus:border-primary disabled:opacity-60"
              >
                {STATUS_OPTIONS.map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>
          </div>
        ))}

        {orders.length === 0 && (
          <p className="text-muted">No orders have been placed yet.</p>
        )}
      </div>
    </div>
  );
}
