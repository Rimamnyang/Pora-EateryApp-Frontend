import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMenuItems } from "../services/menuService";
import MealCard from "../components/MealCard";
import LoadingSpinner from "../components/LoadingSpinner";

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMenuItems()
      .then((items) => setFeatured(items.slice(0, 6)))
      .catch(() => setFeatured([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 sm:px-6 md:grid-cols-2 md:py-28">
          <div>
            <p className="mb-3 inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-gold">
              Now delivering
            </p>
            <h1 className="font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Home-style Nigerian food, ordered in minutes.
            </h1>
            <p className="mt-5 max-w-md text-white/80">
              Jollof, swallow, soups, and more — cooked fresh, delivered hot.
              Browse the full menu and place your order today.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/menu"
                className="rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ink transition hover:bg-gold-light"
              >
                View the menu
              </Link>
              <Link
                to="/register"
                className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:border-gold hover:text-gold"
              >
                Create an account
              </Link>
            </div>
          </div>
          <div className="relative hidden md:block">
            <div className="ticket-edge rounded-2xl bg-gold/95 p-8 text-ink shadow-xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-ink/60">Order ticket</p>
              <p className="mt-2 font-display text-2xl font-semibold">Jollof Rice &amp; Chicken</p>
              <p className="mt-1 text-sm text-ink/70">Ready in 25–35 mins</p>
              <div className="mt-6 flex items-center justify-between border-t border-ink/15 pt-4 text-sm">
                <span>Status</span>
                <span className="font-semibold">Preparing</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured meals */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-gold-dark">On the menu</p>
            <h2 className="mt-1 text-3xl font-semibold">Popular right now</h2>
          </div>
          <Link to="/menu" className="text-sm font-semibold text-primary hover:text-primary-light">
            See full menu &rarr;
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner label="Loading meals" />
        ) : featured.length === 0 ? (
          <p className="text-muted">No meals available yet — check back soon.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((meal) => (
              <MealCard key={meal._id} meal={meal} />
            ))}
          </div>
        )}
      </section>

      {/* How it works */}
      <section className="bg-surface py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center text-3xl font-semibold">How it works</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {[
              { title: "Browse the menu", body: "Search and filter by category, or explore everything we're cooking today." },
              { title: "Place your order", body: "Add meals to your cart, confirm your delivery address, and check out." },
              { title: "Track it live", body: "Follow your order from Pending to Delivered right from your account." },
            ].map((step, i) => (
              <div key={step.title} className="rounded-2xl border border-ink/10 p-6">
                <span className="font-display text-3xl font-semibold text-gold-dark">{i + 1}</span>
                <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm text-muted">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
