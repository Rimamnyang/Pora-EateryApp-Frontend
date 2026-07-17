import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, Navigate } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import { createOrder } from "../services/orderService";

export default function Checkout() {
  const { items, totalAmount, clearCart } = useCart();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(price);

  // Guard: nothing to check out
  if (items.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  const onSubmit = async ({ deliveryAddress }) => {
    setServerError("");
    try {
      const orderItems = items.map((i) => ({
        menuItem: i.menuItem._id,
        quantity: i.quantity,
      }));
      const order = await createOrder({ items: orderItems, deliveryAddress });
      clearCart();
      navigate("/orders", { state: { justPlaced: order._id } });
    } catch (err) {
      setServerError(err.response?.data?.message || "Could not place order. Please try again.");
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold">Checkout</h1>

      <div className="mt-8 rounded-2xl border border-ink/10 p-6">
        <h2 className="font-semibold">Order summary</h2>
        <div className="mt-4 space-y-2 text-sm">
          {items.map(({ menuItem, quantity }) => (
            <div key={menuItem._id} className="flex justify-between text-muted">
              <span>{menuItem.name} &times; {quantity}</span>
              <span>{formatPrice(menuItem.price * quantity)}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-between border-t border-ink/10 pt-4 font-semibold">
          <span>Total</span>
          <span className="text-primary">{formatPrice(totalAmount)}</span>
        </div>
      </div>

      {serverError && (
        <div className="mt-6 rounded-lg border border-pepper/30 bg-pepper/5 px-4 py-3 text-sm text-pepper">
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6" noValidate>
        <label className="mb-1 block text-sm font-medium" htmlFor="deliveryAddress">
          Delivery address
        </label>
        <textarea
          id="deliveryAddress"
          rows={3}
          placeholder="Street, city, and any landmark to help the rider find you"
          className="w-full rounded-lg border border-ink/15 px-4 py-2.5 outline-none focus:border-primary"
          {...register("deliveryAddress", { required: "Delivery address is required" })}
        />
        {errors.deliveryAddress && (
          <p className="mt-1 text-sm text-pepper">{errors.deliveryAddress.message}</p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-6 w-full rounded-full bg-primary py-3.5 text-sm font-semibold text-white transition hover:bg-primary-light disabled:opacity-60"
        >
          {isSubmitting ? "Placing order..." : `Place order — ${formatPrice(totalAmount)}`}
        </button>
      </form>
    </div>
  );
}
