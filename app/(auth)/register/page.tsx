"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function RegisterPage() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function onSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const form = new FormData(e.currentTarget);

      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          firstname: form.get("firstname"),
          lastname: form.get("lastname"),
          username: form.get("username"),
          email: form.get("email"),
          password: form.get("password"),
          confirmPassword: form.get("confirmPassword"),
        }),
      });
      const data = await res.json();
      setLoading(false);

      if (!res.ok || !data.success) return setError(data.message);
      router.push("/login");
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
        <div className="flex items-center justify-between gap-4">
          <div className="">
            <label htmlFor="firstname" className="text-lg">
              Firstname
            </label>
            <input
              id="firstname"
              name="firstname"
              type="text"
              aria-label="firstname"
              className="p-3 h-11 min-w-0 w-full flex-1 rounded-full bg-muted px-4.5 text-sm text-foreground placeholder:text-muted-foreground"
            />
          </div>
          <div>
            <label htmlFor="lastname" className="text-lg">
              Lastname
            </label>
            <input
              id="lastname"
              name="lastname"
              type="text"
              aria-label="lastname"
              className="p-3 h-11 min-w-0 w-full flex-1 rounded-full bg-muted px-4.5 text-sm text-foreground placeholder:text-muted-foreground"
            />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="username" className="text-lg">
            Username
          </label>
          <input
            id="username"
            name="username"
            type="text"
            aria-label="username"
            className="p-3 h-11 min-w-0 flex-1 rounded-full bg-muted px-4.5 text-sm text-foreground placeholder:text-muted-foreground"
          />
        </div>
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
        <div className="flex flex-col gap-2">
          <label htmlFor="confirm-password" className="text-lg">
            Confirm Password
          </label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            aria-label="confirm-password"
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
          {loading ? "Signing up..." : "Register"}
        </button>

        <div className="text-center text-muted-foreground">
          already registered?{" "}
          <Link href="/login" className="underline">
            click here to login
          </Link>
        </div>
      </div>
    </form>
  );
}
