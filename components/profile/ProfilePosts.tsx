"use client";

import { useState } from "react";
import type { Post } from "@/data/post";
import PostCard from "../ui/PostCard";

const tabs = ["Posts", "Saved", "Likes"] as const;
type Tab = (typeof tabs)[number];

export default function ProfilePosts({
  posts,
  userId,
}: {
  posts: Post[];
  userId: string | undefined;
}) {
  const [tab, setTab] = useState<Tab>("Posts");

  const shown = posts.filter((p) => {
    if (tab === "Posts") return p.author.id === userId;
    if (tab === "Saved") return p.saved;
    return p.myReaction !== null; // Likes
  });

  return (
    <>
      <ul className="flex items-center gap-4">
        {tabs.map((t) => (
          <li key={t}>
            <button
              type="button"
              aria-pressed={tab === t}
              onClick={() => setTab(t)}
              className={`${tab === t ? "bg-primary text-background" : "bg-muted text-muted-foreground"} w-fit cursor-pointer rounded-full p-2 px-4 text-sm font-bold`}
            >
              {t}
            </button>
          </li>
        ))}
      </ul>

      <section className="flex flex-col gap-4">
        {shown.length === 0 ? (
          <p className="py-10 text-center text-muted-foreground">
            Nothing here yet.
          </p>
        ) : (
          shown.map((post) => <PostCard key={post.id} post={post} />)
        )}
      </section>
    </>
  );
}
