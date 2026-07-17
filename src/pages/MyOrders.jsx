import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { getMyOrders } from "../services/orderService";
import StatusBadge from "../components/StatusBadge";
import LoadingSpinner from "../components/LoadingSpinner";

export default function MyOrders() {
  const location = useLocation();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getMyOrders()
      .then(setOrders)
      .catch(() => setError("Could not load your orders."))
      .finally(() => setLoading(false));
  }, []);

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(price);

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

  if (loading) return <LoadingSpinner label="Loading your orders" />;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold">My orders</h1>

      {location.state?.justPlaced && (
        <div className="mt-6 rounded-lg border border-primary/30 bg-primary/5 px-4 py-3 text-sm text-primary">
          Your order was placed successfully! Track its status below.
        </div>
      )}

      {error && (
        <div className="mt-6 rounded-lg border border-pepper/30 bg-pepper/5 px-4 py-3 text-sm text-pepper">
          {error}
        </div>
      )}

      {orders.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-ink/20 py-16 text-center">
          <p className="text-muted">You haven't placed any orders yet.</p>
          <Link to="/menu" className="mt-4 inline-block text-primary hover:text-primary-light">
            Browse the menu &rarr;
          </Link>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="rounded-2xl border border-ink/10 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs text-muted">Order #{order._id.slice(-6).toUpperCase()}</p>
                  <p className="text-sm text-muted">{formatDate(order.createdAt)}</p>
                </div>
                <StatusBadge status={order.status} />
              </div>

              <ul className="mt-4 space-y-1 text-sm">
                {order.items.map((item, idx) => (
                  <li key={idx} className="flex justify-between text-muted">
                    <span>{item.menuItem?.name || "Item"} &times; {item.quantity}</span>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex items-center justify-between border-t border-ink/10 pt-3">
                <span className="text-sm text-muted">Delivering to: {order.deliveryAddress}</span>
                <span className="font-semibold text-primary">{formatPrice(order.totalAmount)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
