import { useEffect, useState } from "react";
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../../services/categoryService";
import LoadingSpinner from "../../components/LoadingSpinner";

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const loadCategories = () => {
    setLoading(true);
    getCategories()
      .then(setCategories)
      .catch(() => setError("Could not load categories."))
      .finally(() => setLoading(false));
  };

  useEffect(loadCategories, []);

  const resetForm = () => {
    setName("");
    setDescription("");
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      if (editingId) {
        await updateCategory(editingId, { name, description });
      } else {
        await createCategory({ name, description });
      }
      resetForm();
      loadCategories();
    } catch (err) {
      setError(err.response?.data?.message || "Could not save category.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (cat) => {
    setEditingId(cat._id);
    setName(cat.name);
    setDescription(cat.description || "");
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this category? This will fail if any menu items still use it.")) return;
    setError("");
    try {
      await deleteCategory(id);
      loadCategories();
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete category.");
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-semibold">Categories</h1>
      <p className="mt-1 text-muted">
        Create the categories menu items will be grouped under (e.g. Rice, Soup, Drinks).
      </p>

      {error && (
        <div className="mt-6 rounded-lg border border-pepper/30 bg-pepper/5 px-4 py-3 text-sm text-pepper">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 flex flex-wrap items-end gap-3 rounded-2xl border border-ink/10 bg-surface p-5">
        <div className="flex-1 min-w-[160px]">
          <label className="mb-1 block text-sm font-medium" htmlFor="cat-name">Name</label>
          <input
            id="cat-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full rounded-lg border border-ink/15 px-3 py-2 outline-none focus:border-primary"
          />
        </div>
        <div className="flex-1 min-w-[200px]">
          <label className="mb-1 block text-sm font-medium" htmlFor="cat-desc">Description (optional)</label>
          <input
            id="cat-desc"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-lg border border-ink/15 px-3 py-2 outline-none focus:border-primary"
          />
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white hover:bg-primary-light disabled:opacity-60"
        >
          {editingId ? "Update" : "Add category"}
        </button>
        {editingId && (
          <button type="button" onClick={resetForm} className="text-sm text-muted hover:text-ink">
            Cancel
          </button>
        )}
      </form>

      {loading ? (
        <LoadingSpinner label="Loading categories" />
      ) : (
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <div key={cat._id} className="flex items-start justify-between rounded-2xl border border-ink/10 bg-surface p-4">
              <div>
                <p className="font-semibold">{cat.name}</p>
                {cat.description && <p className="mt-1 text-sm text-muted">{cat.description}</p>}
              </div>
              <div className="flex shrink-0 gap-2 text-sm">
                <button onClick={() => handleEdit(cat)} className="text-primary hover:text-primary-light">Edit</button>
                <button onClick={() => handleDelete(cat._id)} className="text-pepper hover:text-pepper-dark">Delete</button>
              </div>
            </div>
          ))}
          {categories.length === 0 && (
            <p className="text-muted">No categories yet — add your first one above.</p>
          )}
        </div>
      )}
    </div>
  );
}
