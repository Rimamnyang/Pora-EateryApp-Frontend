import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";

export default function MealCard({ meal }) {
  const { addItem } = useCart();

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(price);

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-surface transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-ink/5">
      <Link to={`/menu/${meal._id}`} className="block aspect-[4/3] overflow-hidden bg-ink/5">
        {meal.imageUrl ? (
          <img
            src={meal.imageUrl}
            alt={meal.name}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-muted">
            <span className="text-sm">No image</span>
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <Link to={`/menu/${meal._id}`}>
            <h3 className="font-display text-lg font-semibold leading-snug hover:text-primary">
              {meal.name}
            </h3>
          </Link>
          {!meal.isAvailable && (
            <span className="shrink-0 rounded-full bg-pepper/10 px-2 py-0.5 text-xs font-medium text-pepper">
              Unavailable
            </span>
          )}
        </div>

        <p className="line-clamp-2 text-sm text-muted">{meal.description}</p>

        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="font-display text-lg font-semibold text-primary">
            {formatPrice(meal.price)}
          </span>
          <button
            onClick={() => addItem(meal, 1)}
            disabled={!meal.isAvailable}
            className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-light disabled:cursor-not-allowed disabled:opacity-40"
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}
