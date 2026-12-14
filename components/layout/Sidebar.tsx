"use client";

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

export default function Sidebar({ user }: { user: UserProp }) {
  const pathname = usePathname();
  const { open } = useCreatePost();
  const router = useRouter();

  async function logOut() {
    await fetch("/api/logout", { method: "POST", credentials: "include" });
    router.push("/login");
    router.refresh();
  }

  const nav = [
    {
      href: "/home",
      icon: House,
      name: "Home",
    },
    {
      href: "/explore",
      icon: Search,
      name: "Explore",
    },
    {
      href: "/activity",
      icon: Bell,
      name: "Activity",
    },
    {
      href: "/people",
      icon: Users,
      name: "People",
    },
    {
      href: "/chats",
      icon: MessageCircle,
      name: "Chats",
    },
    {
      href: `/profile/${user.username}`,
      icon: User,
      name: "Profile",
    },
  ];

  return (
    <aside className="hidden md:flex flex-col justify-between w-62 shrink-0 gap-6 p-4 border-r border-border">
      <div className="flex items-center gap-2">
        <div className="font-heading font-bold text-2xl bg-primary text-background h-8 w-8 flex items-center justify-center rounded-md">
          O
        </div>
        <h1 className="text-2xl shrink-0">Odin Book</h1>
      </div>

      <div className="flex-1 flex flex-col gap-6">
        <nav>
          <ul className="flex flex-col gap-4">
            {nav.map((route, index) => {
              const Icon = route.icon;
              return (
                <li key={index}>
                  <Link
                    href={route.href}
                    className={` ${pathname.includes(route.href) ? "bg-surface-3 text-primary" : "hover:bg-surface-3/50"} rounded-md py-2 px-3 text-muted-foreground flex items-center gap-4`}
                  >
                    <Icon size={22} />
                    <p
                      className={`${pathname.includes(route.href) ? "text-foreground" : ""}`}
                    >
                      {route.name}
                    </p>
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
            className={`flex size-11 shrink-0 items-center justify-center rounded-full text-sm font-bold text-background bg-red-100 `}
          >
            ID
          </div>
          <div>
            <p className="font-bold">
              {user.firstname} {user.lastname}
            </p>
            <p className="text-sm text-muted-foreground">@{user.username}</p>
          </div>
        </div>

        <button onClick={logOut} className="cursor-pointer">
          <LogOut />
        </button>
      </div>
    </aside>
  );
}
