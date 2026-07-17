import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  // If ProtectedRoute redirected here, send the user back where they were headed
  const redirectTo = location.state?.from?.pathname || "/";

  const onSubmit = async (formData) => {
    setServerError("");
    try {
      await login(formData);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setServerError(err.response?.data?.message || "Invalid email or password");
    }
  };

  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-semibold">Welcome back</h1>
      <p className="mt-2 text-muted">Log in to your account.</p>

      {serverError && (
        <div className="mt-6 rounded-lg border border-pepper/30 bg-pepper/5 px-4 py-3 text-sm text-pepper">
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4" noValidate>
        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            className="w-full rounded-lg border border-ink/15 px-4 py-2.5 outline-none focus:border-primary"
            {...register("email", { required: "Email is required" })}
          />
          {errors.email && <p className="mt-1 text-sm text-pepper">{errors.email.message}</p>}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            className="w-full rounded-lg border border-ink/15 px-4 py-2.5 outline-none focus:border-primary"
            {...register("password", { required: "Password is required" })}
          />
          {errors.password && <p className="mt-1 text-sm text-pepper">{errors.password.message}</p>}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-full bg-primary py-3 text-sm font-semibold text-white transition hover:bg-primary-light disabled:opacity-60"
        >
          {isSubmitting ? "Logging in..." : "Log in"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        Don't have an account?{" "}
        <Link to="/register" className="font-semibold text-primary hover:text-primary-light">
          Sign up
        </Link>
      </p>
    </div>
  );
}
