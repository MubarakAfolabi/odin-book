"use client";

import { useChat } from "@/context/ChatContext";
import { useCreatePost } from "@/context/PostModalContext";
import { UserProp } from "@/lib/auth";
import {
  Bell,
  House,
  LogOut,
  MessageCircle,
  Search,
  User,
  Users,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

// Full class names, so Tailwind can find them
const avatarColors: Record<string, string> = {
  pink: "bg-pink",
  gold: "bg-gold",
  sky: "bg-sky",
  lavender: "bg-lavender",
  mint: "bg-mint",
  lime: "bg-lime",
};

export default function Sidebar({
  user,
  badge = 0,
}: {
  user: UserProp;
  badge?: number;
}) {
  const pathname = usePathname();
  const { open } = useCreatePost();
  const { unreadTotal } = useChat();
  const router = useRouter();

  async function logOut() {
    await fetch("/api/logout", { method: "POST", credentials: "include" });
    router.push("/login");
    router.refresh();
  }

  const nav = [
    { href: "/home", icon: House, name: "Home" },
    { href: "/explore", icon: Search, name: "Explore" },
    { href: "/activity", icon: Bell, name: "Activity" },
    { href: "/people", icon: Users, name: "People" },
    { href: "/chats", icon: MessageCircle, name: "Chats" },
    { href: `/profile/${user.username}`, icon: User, name: "Profile" },
  ];

  // the number shown next to each link, if any
  const counts: Record<string, number> = {
    Activity: badge,
    Chats: unreadTotal,
  };

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const initials =
    `${user.firstname.charAt(0)}${user.lastname.charAt(0)}`.toUpperCase();

  return (
    <aside className="hidden md:flex flex-col justify-between w-62 shrink-0 gap-6 p-4 border-r border-border">
      <Link href="/home" className="flex items-center gap-2">
        <div className="font-heading font-bold text-2xl bg-primary text-background h-8 w-8 flex items-center justify-center rounded-md">
          O
        </div>
        <span className="font-heading text-2xl font-extrabold shrink-0">
          Odin Book
        </span>
      </Link>

      <div className="flex-1 flex flex-col gap-6">
        <nav aria-label="Main">
          <ul className="flex flex-col gap-4">
            {nav.map((route) => {
              const Icon = route.icon;
              const active = isActive(route.href);
              const count = counts[route.name] ?? 0;
              return (
                <li key={route.href}>
                  <Link
                    href={route.href}
                    aria-current={active ? "page" : undefined}
                    className={` ${active ? "bg-surface-3 text-primary" : "hover:bg-surface-3/50"} rounded-md py-2 px-3 text-muted-foreground flex items-center gap-4`}
                  >
                    <Icon size={22} />
                    <p className={`${active ? "text-foreground" : ""}`}>
                      {route.name}
                    </p>

                    {count > 0 && (
                      <span
                        aria-label={`${count} new`}
                        className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-xs font-bold text-accent-foreground"
                      >
                        {count}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          onClick={open}
          className="bg-primary text-background font-bold p-3 rounded-full cursor-pointer"
        >
          New Post
        </button>
      </div>

      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className={`flex size-11 shrink-0 items-center justify-center rounded-full text-sm font-bold text-background ${avatarColors[user.color] ?? "bg-lime"}`}
          >
            {initials}
          </div>
          <div>
            <p className="font-bold">
              {user.firstname} {user.lastname}
            </p>
            <p className="text-sm text-muted-foreground">@{user.username}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={logOut}
          aria-label="Log out"
          className="cursor-pointer"
        >
          <LogOut />
        </button>
      </div>
    </aside>
  );
}
