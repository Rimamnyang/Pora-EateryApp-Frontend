import { useEffect, useRef, useState } from "react";
import {
  getMenuItems,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
} from "../../services/menuService";
import { getCategories } from "../../services/categoryService";
import LoadingSpinner from "../../components/LoadingSpinner";

// ─── helpers ─────────────────────────────────────────────────────────────────

/** Text fields that live in the form state (image is handled separately). */
const emptyForm = {
  name: "",
  description: "",
  price: "",
  category: "",
  isAvailable: true,
};

// ─── component ────────────────────────────────────────────────────────────────

export default function AdminMenu() {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Text fields
  const [form, setForm] = useState(emptyForm);
  // The actual File object selected by the admin (or null)
  const [imageFile, setImageFile] = useState(null);
  // URL used only for the <img> preview — either a blob:// URL from
  // URL.createObjectURL (new pick) or an existing Cloudinary URL (on edit open)
  const [imagePreview, setImagePreview] = useState(null);
  // Inline error shown only when the admin tries to create without an image
  const [imageError, setImageError] = useState("");

  const [editingId, setEditingId] = useState(null);
  // When editing we remember the current Cloudinary URL so we can re-use it
  // if the admin doesn't pick a new image
  const [existingImageUrl, setExistingImageUrl] = useState(null);

  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // ref to the hidden file input so we can clear it programmatically
  const fileInputRef = useRef(null);
  // ref to hold the current blob:// URL so we can revoke it when it changes
  const blobUrlRef = useRef(null);

  // ── data loading ────────────────────────────────────────────────────────────

  const loadData = () => {
    setLoading(true);
    Promise.all([getMenuItems(), getCategories()])
      .then(([menuData, catData]) => {
        setItems(menuData);
        setCategories(catData);
      })
      .catch(() => setError("Could not load menu data."))
      .finally(() => setLoading(false));
  };

  useEffect(loadData, []);

  // Revoke any blob URL when the component unmounts to free memory
  useEffect(() => {
    return () => {
      if (blobUrlRef.current) URL.revokeObjectURL(blobUrlRef.current);
    };
  }, []);

  // ── formatters ──────────────────────────────────────────────────────────────

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0,
    }).format(price);

  // ── form helpers ────────────────────────────────────────────────────────────

  /** Revokes any existing blob URL and clears image state. */
  const clearImage = () => {
    if (blobUrlRef.current) {
      URL.revokeObjectURL(blobUrlRef.current);
      blobUrlRef.current = null;
    }
    setImageFile(null);
    setImagePreview(null);
    setImageError("");
  };

  const resetForm = () => {
    setForm(emptyForm);
    clearImage();
    setExistingImageUrl(null);
    setEditingId(null);
    setShowForm(false);
    setError("");
    // Also reset the file input element so the browser's "no file chosen" text returns
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };

  /**
   * Called every time the admin picks a file.
   * Creates a local blob URL for the preview <img> and stores the File object.
   */
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Revoke the previous blob URL before creating a new one
    if (blobUrlRef.current) {
      URL.revokeObjectURL(blobUrlRef.current);
    }

    const previewUrl = URL.createObjectURL(file);
    blobUrlRef.current = previewUrl;

    setImageFile(file);
    setImagePreview(previewUrl);
    setImageError(""); // clear any previous "please select an image" error
  };

  // ── submit ──────────────────────────────────────────────────────────────────

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (categories.length === 0) {
      setError("Create at least one category first, on the Categories page.");
      return;
    }

    // Image is required when creating a new meal.
    // On edit it is optional — the existing image is preserved if none is picked.
    if (!editingId && !imageFile) {
      setImageError("Please select an image for this meal.");
      return;
    }

    setSubmitting(true);
    try {
      /**
       * Build a FormData so the browser can encode both text fields and the
       * binary image file in a single multipart/form-data request.
       * The backend's multer middleware parses this format.
       */
      const fd = new FormData();
      fd.append("name", form.name);
      fd.append("description", form.description);
      fd.append("price", Number(form.price));
      fd.append("category", form.category);
      fd.append("isAvailable", form.isAvailable);

      // Only append the image if the admin actually picked a new file.
      // If no new file is appended during an edit, the backend leaves
      // the existing Cloudinary URL on the document unchanged.
      if (imageFile) {
        fd.append("image", imageFile);
      }

      if (editingId) {
        await updateMenuItem(editingId, fd);
      } else {
        await createMenuItem(fd);
      }

      resetForm();
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || "Could not save menu item.");
    } finally {
      setSubmitting(false);
    }
  };

  // ── edit / delete handlers ──────────────────────────────────────────────────

  const handleEdit = (item) => {
    setEditingId(item._id);
    setForm({
      name: item.name,
      description: item.description,
      price: item.price,
      category: item.category?._id || "",
      isAvailable: item.isAvailable,
    });

    // Show the existing Cloudinary image as the initial preview.
    // imageFile stays null — meaning "no new file chosen yet".
    setExistingImageUrl(item.imageUrl || null);
    setImagePreview(item.imageUrl || null);
    setImageFile(null);
    setImageError("");

    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this menu item?")) return;
    setError("");
    try {
      await deleteMenuItem(id);
      loadData();
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete menu item.");
    }
  };

  // ── render ──────────────────────────────────────────────────────────────────

  return (
    <div>
      {/* Header row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold">Menu</h1>
          <p className="mt-1 text-muted">Add, edit, or remove meals from the menu.</p>
        </div>
        <button
          onClick={() => {
            resetForm();
            setShowForm((s) => !s);
          }}
          className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-light"
        >
          {showForm ? "Close" : "+ Add meal"}
        </button>
      </div>

      {/* Global error banner */}
      {error && (
        <div className="mt-6 rounded-lg border border-pepper/30 bg-pepper/5 px-4 py-3 text-sm text-pepper">
          {error}
        </div>
      )}

      {/* Create / Edit form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mt-6 grid gap-4 rounded-2xl border border-ink/10 bg-surface p-6 sm:grid-cols-2"
        >
          {/* Name */}
          <div>
            <label className="mb-1 block text-sm font-medium">Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-ink/15 px-3 py-2 outline-none focus:border-primary"
            />
          </div>

          {/* Category */}
          <div>
            <label className="mb-1 block text-sm font-medium">Category</label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-ink/15 px-3 py-2 outline-none focus:border-primary"
            >
              <option value="" disabled>Select a category</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>{cat.name}</option>
              ))}
            </select>
          </div>

          {/* Price */}
          <div>
            <label className="mb-1 block text-sm font-medium">Price (NGN)</label>
            <input
              type="number"
              name="price"
              min="1"
              step="1"
              value={form.price}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-ink/15 px-3 py-2 outline-none focus:border-primary"
            />
          </div>

          {/* ── Image upload field ─────────────────────────────────────────── */}
          <div>
            <label className="mb-1 block text-sm font-medium">
              Meal image{editingId ? " (leave empty to keep current)" : " *"}
            </label>

            {/* Image preview — shows blob URL (new pick) or Cloudinary URL (edit) */}
            {imagePreview && (
              <div className="mb-2 overflow-hidden rounded-lg border border-ink/10">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="h-36 w-full object-cover"
                />
              </div>
            )}

            {/* The actual file input — hidden and triggered by the styled button */}
            <input
              ref={fileInputRef}
              id="meal-image-input"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              className="hidden"
            />

            {/* Styled trigger button */}
            <label
              htmlFor="meal-image-input"
              className="flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-ink/25 px-3 py-2 text-sm text-muted transition hover:border-primary hover:text-primary"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1M12 12V4m0 0L8 8m4-4l4 4"
                />
              </svg>
              {imageFile
                ? imageFile.name
                : existingImageUrl
                ? "Replace current image…"
                : "Choose image (JPG, PNG, WEBP)"}
            </label>

            {/* Inline validation error shown when admin submits without an image */}
            {imageError && (
              <p className="mt-1 text-xs text-pepper">{imageError}</p>
            )}
          </div>
          {/* ── end image field ────────────────────────────────────────────── */}

          {/* Description — spans both columns */}
          <div className="sm:col-span-2">
            <label className="mb-1 block text-sm font-medium">Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              required
              rows={3}
              className="w-full rounded-lg border border-ink/15 px-3 py-2 outline-none focus:border-primary"
            />
          </div>

          {/* Available toggle */}
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              name="isAvailable"
              checked={form.isAvailable}
              onChange={handleChange}
            />
            Available for ordering
          </label>

          {/* Action buttons */}
          <div className="sm:col-span-2 flex gap-3">
            <button
              type="submit"
              disabled={submitting}
              className="rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white hover:bg-primary-light disabled:opacity-60"
            >
              {submitting ? "Saving…" : editingId ? "Update meal" : "Create meal"}
            </button>
            <button
              type="button"
              onClick={resetForm}
              className="text-sm text-muted hover:text-ink"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Menu items table */}
      {loading ? (
        <LoadingSpinner label="Loading menu" />
      ) : (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-ink/10 bg-surface">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-ink/10 text-left text-muted">
                <th className="px-4 py-3 font-medium">Image</th>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Category</th>
                <th className="px-4 py-3 font-medium">Price</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item._id} className="border-b border-ink/5 last:border-0">
                  {/* Small thumbnail in the table */}
                  <td className="px-4 py-3">
                    {item.imageUrl ? (
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="h-10 w-10 rounded-lg object-cover"
                      />
                    ) : (
                      <div className="h-10 w-10 rounded-lg bg-ink/5 flex items-center justify-center">
                        <span className="text-[10px] text-muted">—</span>
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3 font-medium">{item.name}</td>
                  <td className="px-4 py-3 text-muted">{item.category?.name || "—"}</td>
                  <td className="px-4 py-3">{formatPrice(item.price)}</td>
                  <td className="px-4 py-3">
                    <span className={item.isAvailable ? "text-primary" : "text-pepper"}>
                      {item.isAvailable ? "Available" : "Unavailable"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => handleEdit(item)}
                      className="mr-3 text-primary hover:text-primary-light"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(item._id)}
                      className="text-pepper hover:text-pepper-dark"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {items.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-6 text-center text-muted">
                    No menu items yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
