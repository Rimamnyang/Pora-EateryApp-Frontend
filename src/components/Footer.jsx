import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-ink/10 bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <h3 className="font-display text-lg font-semibold">Pora Eatery</h3>
            <p className="mt-2 text-sm text-muted">
              Home-style Nigerian food, ordered online, delivered to your door.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-muted">Explore</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link to="/menu" className="hover:text-primary">Menu</Link></li>
              <li><Link to="/about" className="hover:text-primary">About</Link></li>
              <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-muted">Account</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link to="/login" className="hover:text-primary">Log in</Link></li>
              <li><Link to="/register" className="hover:text-primary">Sign up</Link></li>
              <li><Link to="/orders" className="hover:text-primary">Track an order</Link></li>
            </ul>
          </div>
        </div>
        <p className="mt-8 border-t border-ink/10 pt-6 text-xs text-muted">
          &copy; {new Date().getFullYear()} Emmanuel Rimamnyang. Built as a PORA Tech Academy capstone project.
        </p>
      </div>
    </footer>
  );
}
