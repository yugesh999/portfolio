"use client";

import { useState } from "react";
import { loginAdmin } from "@/lib/api/admin-auth";

export default function AdminLoginPage() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await loginAdmin({
        email,
        password,
      });

      console.log(response);
      setSuccessMessage(response.message);
    } catch (error) {
      if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage("Something went wrong. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-8">
        <h1 className="text-2xl font-semibold text-foreground">
          Admin Login
        </h1>

        <p className="mt-2 text-sm text-muted">
          Sign in to manage your portfolio.
        </p>

        <form className="mt-8" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-foreground"
            >
              Email
            </label>

            <input
              id="email"
              type="email"
              name="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-none transition focus:border-accent"
              placeholder="admin@example.com"
            />
          </div>

          <div className="mt-6">
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-foreground"
            >
              Password
            </label>

            <input
              id="password"
              type="password"
              name="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-none transition focus:border-accent"
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            className="mt-8 w-full rounded-xl bg-accent px-4 py-3 font-medium text-background transition hover:-translate-y-0.5 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Signing in..." : "Sign In"}
          </button>

          {errorMessage && (
            <p className="mt-4 text-center text-sm text-red-400" role="alert">
              {errorMessage}
            </p>
          )}

          {successMessage && (
            <p className="mt-4 text-center text-sm text-green-400" role="status">
              {successMessage}
            </p>
          )}
          
          <a
            href="/"
            className="mt-6 block text-center text-sm text-muted transition hover:text-accent"
          >
            ← Back to Portfolio
          </a>
        </form>
      </div>
    </main>
  );
}