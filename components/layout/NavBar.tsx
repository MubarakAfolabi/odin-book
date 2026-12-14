"use client";

import { UserProp } from "@/lib/auth";
import { Bell, House, MessageCircle, Search, User, Users } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavBar({ user }: { user: UserProp }) {
  const pathname = usePathname();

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
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-nav">
      <nav>
        <ul className="flex items-center justify-between py-1 px-4">
          {nav.map((route, index) => {
            const Icon = route.icon;
            return (
              <li key={index}>
                <Link
                  href={route.href}
                  className={` ${pathname.includes(route.href) ? "bg-surface-3 text-primary rounded-md" : ""} py-2 px-3 text-xs text-muted-foreground flex flex-col gap-1 items-center`}
                >
                  <Icon size={20} />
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
    </div>
  );
}
