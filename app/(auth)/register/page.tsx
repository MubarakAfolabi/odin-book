import Link from "next/link";

export default function RegisterPage() {
  return (
    <form className="flex flex-col gap-8 mx-auto w-full max-w-xl">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="username" className="text-lg">
            Username
          </label>
          <input
            id="username"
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
            id="confirm-password"
            type="password"
            aria-label="confirm-password"
            className="p-3 h-11 min-w-0 flex-1 rounded-full bg-muted px-4.5 text-sm text-foreground placeholder:text-muted-foreground"
          />
        </div>
      </div>
      <div>
        <button
          type="submit"
          className="w-full rounded-full bg-primary p-4 text-lg font-bold text-primary-foreground cursor-pointer"
        >
          Register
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
