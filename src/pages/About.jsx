export default function About() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-gold-dark">Our story</p>
      <h1 className="mt-2 text-4xl font-semibold">About Pora Eatery</h1>
      <div className="mt-6 space-y-4 text-muted">
        <p>
          Pora Eatery started as a single kitchen serving home-style Nigerian
          meals to the neighborhood. What began as jollof rice for a few regulars
          has grown into a full menu of rice dishes, soups, swallow, drinks,
          desserts, and small chops — all cooked the way you'd expect from a
          family kitchen, not a factory line.
        </p>
        <p>
          We built this platform so you can order what you're craving without
          the wait on the phone: browse the menu, pick your meals, and track
          your order from the kitchen to your door.
        </p>
        <p>
          Every dish is prepared fresh once your order comes in — that's why
          you'll see a status update as your food moves from Pending to
          Preparing to Out for Delivery.
        </p>
      </div>
    </div>
  );
}
