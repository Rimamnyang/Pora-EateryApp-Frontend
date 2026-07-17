export default function CategoryTabs({ categories, activeCategory, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2" role="tablist" aria-label="Menu categories">
      <button
        role="tab"
        aria-selected={!activeCategory}
        onClick={() => onSelect(null)}
        className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
          !activeCategory
            ? "border-primary bg-primary text-white"
            : "border-ink/15 bg-surface text-ink hover:border-primary/40"
        }`}
      >
        All
      </button>
      {categories.map((cat) => (
        <button
          key={cat._id}
          role="tab"
          aria-selected={activeCategory === cat._id}
          onClick={() => onSelect(cat._id)}
          className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
            activeCategory === cat._id
              ? "border-primary bg-primary text-white"
              : "border-ink/15 bg-surface text-ink hover:border-primary/40"
          }`}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
}
