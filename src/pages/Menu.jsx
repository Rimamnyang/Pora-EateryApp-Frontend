import { useEffect, useState } from "react";
import { getMenuItems } from "../services/menuService";
import { getCategories } from "../services/categoryService";
import MealCard from "../components/MealCard";
import CategoryTabs from "../components/CategoryTabs";
import LoadingSpinner from "../components/LoadingSpinner";

export default function Menu() {
  const [categories, setCategories] = useState([]);
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState(null);

  // Load categories once
  useEffect(() => {
    getCategories().then(setCategories).catch(() => setCategories([]));
  }, []);

  // Reload meals whenever search or category changes (debounced on search)
  useEffect(() => {
    const timeout = setTimeout(() => {
      setLoading(true);
      const query = {};
      if (search.trim()) query.search = search.trim();
      if (activeCategory) query.category = activeCategory;

      getMenuItems(query)
        .then(setMeals)
        .catch(() => setMeals([]))
        .finally(() => setLoading(false));
    }, 300);

    return () => clearTimeout(timeout);
  }, [search, activeCategory]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-gold-dark">Full menu</p>
        <h1 className="mt-1 text-4xl font-semibold">What are you craving?</h1>
      </div>

      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <CategoryTabs
          categories={categories}
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
        />
        <div className="relative sm:w-72">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search meals..."
            className="w-full rounded-full border border-ink/15 bg-surface px-4 py-2.5 text-sm outline-none focus:border-primary"
          />
        </div>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading menu" />
      ) : meals.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-ink/20 py-16 text-center text-muted">
          No meals match your search. Try a different category or keyword.
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {meals.map((meal) => (
            <MealCard key={meal._id} meal={meal} />
          ))}
        </div>
      )}
    </div>
  );
}
