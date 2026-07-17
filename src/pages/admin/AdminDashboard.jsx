import { useEffect, useState } from "react";
import { getAllOrders } from "../../services/orderService";
import { getMenuItems } from "../../services/menuService";
import LoadingSpinner from "../../components/LoadingSpinner";

export default function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const [menuCount, setMenuCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getAllOrders(), getMenuItems()])
      .then(([ordersData, menuData]) => {
        setOrders(ordersData);
        setMenuCount(menuData.length);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner label="Loading dashboard" />;

  const totalRevenue = orders
    .filter((o) => o.status !== "Cancelled")
    .reduce((sum, o) => sum + o.totalAmount, 0);
  const pendingCount = orders.filter((o) => o.status === "Pending").length;

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(price);

  const stats = [
    { label: "Total orders", value: orders.length },
    { label: "Pending orders", value: pendingCount },
    { label: "Total revenue", value: formatPrice(totalRevenue) },
    { label: "Menu items", value: menuCount },
  ];

  return (
    <div>
      <h1 className="text-3xl font-semibold">Dashboard</h1>
      <p className="mt-1 text-muted">An overview of orders and the menu.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-ink/10 bg-surface p-6">
            <p className="text-sm text-muted">{stat.label}</p>
            <p className="mt-2 font-display text-3xl font-semibold text-primary">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <h2 className="text-lg font-semibold">Recent orders</h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-ink/10 bg-surface">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-ink/10 text-left text-muted">
                <th className="px-4 py-3 font-medium">Order</th>
                <th className="px-4 py-3 font-medium">Customer</th>
                <th className="px-4 py-3 font-medium">Total</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 8).map((order) => (
                <tr key={order._id} className="border-b border-ink/5 last:border-0">
                  <td className="px-4 py-3">#{order._id.slice(-6).toUpperCase()}</td>
                  <td className="px-4 py-3">{order.user?.name || "—"}</td>
                  <td className="px-4 py-3">{formatPrice(order.totalAmount)}</td>
                  <td className="px-4 py-3">{order.status}</td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-6 text-center text-muted">No orders yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
