import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Register() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (formData) => {
    setServerError("");
    try {
      await signup(formData);
      navigate("/");
    } catch (err) {
      setServerError(err.response?.data?.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-semibold">Create your account</h1>
      <p className="mt-2 text-muted">Sign up to start ordering.</p>

      {serverError && (
        <div className="mt-6 rounded-lg border border-pepper/30 bg-pepper/5 px-4 py-3 text-sm text-pepper">
          {serverError}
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
          <label className="mb-1 block text-sm font-medium" htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            className="w-full rounded-lg border border-ink/15 px-4 py-2.5 outline-none focus:border-primary"
            {...register("email", {
              required: "Email is required",
              pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" },
            })}
          />
          {errors.email && <p className="mt-1 text-sm text-pepper">{errors.email.message}</p>}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="phone">Phone (optional)</label>
          <input
            id="phone"
            className="w-full rounded-lg border border-ink/15 px-4 py-2.5 outline-none focus:border-primary"
            {...register("phone")}
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            className="w-full rounded-lg border border-ink/15 px-4 py-2.5 outline-none focus:border-primary"
            {...register("password", {
              required: "Password is required",
              minLength: { value: 6, message: "Must be at least 6 characters" },
            })}
          />
          {errors.password && <p className="mt-1 text-sm text-pepper">{errors.password.message}</p>}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-full bg-primary py-3 text-sm font-semibold text-white transition hover:bg-primary-light disabled:opacity-60"
        >
          {isSubmitting ? "Creating account..." : "Create account"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-primary hover:text-primary-light">
          Log in
        </Link>
      </p>
    </div>
  );
}
