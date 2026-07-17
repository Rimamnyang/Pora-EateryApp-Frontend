import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import { useAuth } from "../hooks/useAuth";

export default function Cart() {
  const { items, updateQuantity, removeItem, totalAmount } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(price);

  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate("/login", { state: { from: { pathname: "/checkout" } } });
      return;
    }
    navigate("/checkout");
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold">Your cart is empty</h1>
        <p className="mt-2 text-muted">Browse the menu and add something delicious.</p>
        <Link
          to="/menu"
          className="mt-6 inline-block rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white hover:bg-primary-light"
        >
          Browse the menu
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold">Your cart</h1>

      <div className="mt-8 divide-y divide-ink/10 rounded-2xl border border-ink/10">
        {items.map(({ menuItem, quantity }) => (
          <div key={menuItem._id} className="flex items-center gap-4 p-4">
            <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-ink/5">
              {menuItem.imageUrl && (
                <img src={menuItem.imageUrl} alt={menuItem.name} className="h-full w-full object-cover" />
              )}
            </div>

            <div className="flex-1">
              <p className="font-semibold">{menuItem.name}</p>
              <p className="text-sm text-muted">{formatPrice(menuItem.price)} each</p>
            </div>

            <div className="flex items-center rounded-full border border-ink/15">
              <button
                onClick={() => updateQuantity(menuItem._id, quantity - 1)}
                className="px-3 py-1.5 hover:text-primary"
                aria-label={`Decrease quantity of ${menuItem.name}`}
              >
                &minus;
              </button>
              <span className="w-6 text-center text-sm font-medium">{quantity}</span>
              <button
                onClick={() => updateQuantity(menuItem._id, quantity + 1)}
                className="px-3 py-1.5 hover:text-primary"
                aria-label={`Increase quantity of ${menuItem.name}`}
              >
                +
              </button>
            </div>

            <p className="w-24 text-right font-semibold">{formatPrice(menuItem.price * quantity)}</p>

            <button
              onClick={() => removeItem(menuItem._id)}
              className="text-sm text-muted hover:text-pepper"
              aria-label={`Remove ${menuItem.name} from cart`}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between rounded-2xl bg-primary/5 px-6 py-5">
        <span className="text-lg font-semibold">Total</span>
        <span className="font-display text-2xl font-semibold text-primary">{formatPrice(totalAmount)}</span>
      </div>

      <button
        onClick={handleCheckout}
        className="mt-6 w-full rounded-full bg-primary py-3.5 text-sm font-semibold text-white transition hover:bg-primary-light"
      >
        Proceed to checkout
      </button>
    </div>
  );
}
