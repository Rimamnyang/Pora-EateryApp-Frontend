import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { getProfile, updateProfile } from "../services/authService";
import { useAuth } from "../hooks/useAuth";
import LoadingSpinner from "../components/LoadingSpinner";

export default function Profile() {
  const { updateUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  useEffect(() => {
    getProfile()
      .then((profile) => {
        reset({ name: profile.name, phone: profile.phone || "" });
      })
      .catch(() => setServerError("Could not load your profile."))
      .finally(() => setLoading(false));
  }, [reset]);

  const onSubmit = async (formData) => {
    setServerError("");
    setSuccess(false);
    try {
      const updated = await updateProfile(formData);
      updateUser(updated);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2500);
    } catch (err) {
      setServerError(err.response?.data?.message || "Could not update profile.");
    }
  };

  if (loading) return <LoadingSpinner label="Loading profile" />;

  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold">Your profile</h1>
      <p className="mt-2 text-muted">Update your name and phone number.</p>

      {serverError && (
        <div className="mt-6 rounded-lg border border-pepper/30 bg-pepper/5 px-4 py-3 text-sm text-pepper">
          {serverError}
        </div>
      )}
      {success && (
        <div className="mt-6 rounded-lg border border-primary/30 bg-primary/5 px-4 py-3 text-sm text-primary">
          Profile updated successfully.
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4" noValidate>
        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="name">Full name</label>
          <input
            id="name"
            className="w-full rounded-lg border border-ink/15 px-4 py-2.5 outline-none focus:border-primary"
            {...register("name", { required: "Name is required" })}
          />
          {errors.name && <p className="mt-1 text-sm text-pepper">{errors.name.message}</p>}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="phone">Phone</label>
          <input
            id="phone"
            className="w-full rounded-lg border border-ink/15 px-4 py-2.5 outline-none focus:border-primary"
            {...register("phone")}
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-full bg-primary py-3 text-sm font-semibold text-white transition hover:bg-primary-light disabled:opacity-60"
        >
          {isSubmitting ? "Saving..." : "Save changes"}
        </button>
      </form>
    </div>
  );
}
