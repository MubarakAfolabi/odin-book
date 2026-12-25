"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const form = new FormData(e.currentTarget);

      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          email: form.get("email"),
          password: form.get("password"),
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.message || "Login failed. Please try again.");
        return;
      }

      router.push("/home");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      className="flex flex-col gap-8 mx-auto w-full max-w-xl"
      onSubmit={onSubmit}
    >
      {error && <p className="text-red-500 text-center">{error}</p>}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-lg">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            aria-label="email"
            className="p-3 h-11 min-w-0 flex-1 rounded-full bg-muted px-4.5 text-sm text-foreground placeholder:text-muted-foreground"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="password" className="text-lg">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            aria-label="password"
            className="p-3 h-11 min-w-0 flex-1 rounded-full bg-muted px-4.5 text-sm text-foreground placeholder:text-muted-foreground"
          />
        </div>
      </div>
      <div>
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-primary p-4 text-lg font-bold text-primary-foreground cursor-pointer"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <div className="text-center text-muted-foreground">
          not a user?{" "}
          <Link href="/register" className="underline">
            click here to register
          </Link>
        </div>
      </div>
    </form>
  );
}
