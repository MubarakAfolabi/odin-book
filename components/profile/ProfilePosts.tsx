"use client";

import { useState } from "react";
import PostCard from "../ui/PostCard";
import { PostCardSkeleton } from "@/components/ui/skeletons";
import type { Post } from "@/lib/posts";

const PAGE_SIZE = 10; // must match LIMIT in postQueries.js

const tabs = ["Posts", "Saved", "Likes"] as const;
type Tab = (typeof tabs)[number];

type Props = {
  userPosts: Post[] | null;
  savedPosts: Post[];
  likedPosts: Post[];
};

export default function ProfilePosts({
  userPosts,
  savedPosts,
  likedPosts,
}: Props) {
  const [tab, setTab] = useState<Tab>("Posts");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [more, setMore] = useState<Record<Tab, Post[]>>({
    Posts: [],
    Saved: [],
    Likes: [],
  });

  const base: Record<Tab, Post[]> = {
    Posts: userPosts ?? [],
    Saved: savedPosts,
    Likes: likedPosts,
  };

  const [hasMore, setHasMore] = useState<Record<Tab, boolean>>({
    Posts: base.Posts.length >= PAGE_SIZE,
    Saved: base.Saved.length >= PAGE_SIZE,
    Likes: base.Likes.length >= PAGE_SIZE,
  });

  const seen = new Set(base[tab].map((p) => p.id));
  const shown = [...base[tab], ...more[tab].filter((p) => !seen.has(p.id))];

  const username = base.Posts[0]?.author.username;

  const endpoints: Record<Tab, string | null> = {
    Posts: username ? `/api/profile/${username}/posts` : null,
    Saved: "/api/posts/saved",
    Likes: "/api/posts/liked",
  };

  async function loadMore() {
    const current = tab;
    const endpoint = endpoints[current];
    const cursor = shown.at(-1)?.id;

    if (!endpoint || !cursor || loading) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        `${endpoint}?cursor=${encodeURIComponent(cursor)}`,
        {
          credentials: "include",
        },
      );
      if (!res.ok) throw new Error();

      const data: { posts: Post[]; nextCursor: string | null } =
        await res.json();

      setMore((prev) => ({
        ...prev,
        [current]: [...prev[current], ...data.posts],
      }));
      setHasMore((prev) => ({ ...prev, [current]: data.nextCursor !== null }));
    } catch {
      setError("Could not load more posts. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <ul className="flex items-center gap-4">
        {tabs.map((t) => (
          <li key={t}>
            <button
              type="button"
              aria-pressed={tab === t}
              onClick={() => {
                setTab(t);
                setError(null);
              }}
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

        {loading && (
          <div role="status" aria-busy="true">
            <span className="sr-only">Loading more posts</span>
            <PostCardSkeleton />
          </div>
        )}

        {error && (
          <p role="alert" className="text-center text-sm font-bold text-accent">
            {error}
          </p>
        )}

        {hasMore[tab] && !loading && (
          <button
            type="button"
            onClick={loadMore}
            className="mx-auto h-10 cursor-pointer rounded-full bg-muted px-6 text-sm font-bold text-foreground"
          >
            View more
          </button>
        )}
      </section>
    </>
  );
}
