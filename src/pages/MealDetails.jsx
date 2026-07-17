import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getMenuItemById } from "../services/menuService";
import { useCart } from "../hooks/useCart";
import LoadingSpinner from "../components/LoadingSpinner";

export default function MealDetails() {
  const { id } = useParams();
  const { addItem } = useCart();
  const [meal, setMeal] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setLoading(true);
    setNotFound(false);
    getMenuItemById(id)
      .then(setMeal)
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [id]);

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(price);

  if (loading) return <LoadingSpinner label="Loading meal" />;

  if (notFound || !meal) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold">Meal not found</h1>
        <p className="mt-2 text-muted">This item may have been removed from the menu.</p>
        <Link to="/menu" className="mt-6 inline-block text-primary hover:text-primary-light">
          &larr; Back to menu
        </Link>
      </div>
    );
  }

  const handleAdd = () => {
    addItem(meal, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <Link to="/menu" className="text-sm text-muted hover:text-primary">&larr; Back to menu</Link>

      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <div className="aspect-square overflow-hidden rounded-2xl bg-ink/5">
          {meal.imageUrl ? (
            <img src={meal.imageUrl} alt={meal.name} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-muted">No image</div>
          )}
        </div>

        <div>
          {meal.category?.name && (
            <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
              {meal.category.name}
            </span>
          )}
          <h1 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">{meal.name}</h1>
          <p className="mt-4 text-muted">{meal.description}</p>
          <p className="mt-6 font-display text-3xl font-semibold text-primary">
            {formatPrice(meal.price)}
          </p>

          {!meal.isAvailable ? (
            <p className="mt-6 rounded-lg bg-pepper/10 px-4 py-3 text-sm text-pepper">
              This meal is currently unavailable.
            </p>
          ) : (
            <div className="mt-8 flex items-center gap-4">
              <div className="flex items-center rounded-full border border-ink/15">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-4 py-2 text-lg font-medium hover:text-primary"
                  aria-label="Decrease quantity"
                >
                  &minus;
                </button>
                <span className="w-8 text-center font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-4 py-2 text-lg font-medium hover:text-primary"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
              <button
                onClick={handleAdd}
                className="flex-1 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-light"
              >
                {added ? "Added to cart ✓" : "Add to cart"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
