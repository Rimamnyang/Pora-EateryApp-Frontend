import { NavLink, Outlet, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const linkClass = ({ isActive }) =>
  `block rounded-lg px-4 py-2.5 text-sm font-medium transition ${
    isActive ? "bg-gold text-ink" : "text-white/85 hover:bg-white/10"
  }`;

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="flex min-h-screen bg-paper">
      <aside className="flex w-64 shrink-0 flex-col bg-primary-dark px-4 py-6">
        <Link to="/" className="mb-8 px-2 font-display text-lg font-semibold text-white">
          Pora Eatery
        </Link>
        <p className="mb-4 px-2 text-xs uppercase tracking-wide text-white/50">Admin panel</p>
        <nav className="flex flex-1 flex-col gap-1">
          <NavLink to="/admin" end className={linkClass}>Dashboard</NavLink>
          <NavLink to="/admin/categories" className={linkClass}>Categories</NavLink>
          <NavLink to="/admin/menu" className={linkClass}>Menu</NavLink>
          <NavLink to="/admin/orders" className={linkClass}>Orders</NavLink>
        </nav>
        <div className="border-t border-white/10 pt-4">
          <p className="px-2 text-sm text-white/70">{user?.name}</p>
          <button
            onClick={handleLogout}
            className="mt-2 w-full rounded-lg px-2 py-2 text-left text-sm text-white/70 hover:bg-white/10 hover:text-white"
          >
            Log out
          </button>
        </div>
      </aside>
      <main className="flex-1 overflow-x-hidden p-6 sm:p-10">
        <Outlet />
      </main>
    </div>
  );
}
