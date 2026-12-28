"use client";

import { useState } from "react";
import Link from "next/link";
import PostCard from "@/components/ui/PostCard";
import { PostCardSkeleton } from "@/components/ui/skeletons";
import type { Page } from "@/lib/posts";

const tabs = [
  { key: "all", label: "Everyone" },
  { key: "following", label: "Following" },
] as const;
type Scope = (typeof tabs)[number]["key"];

async function fetchPage(scope: Scope, cursor?: string): Promise<Page> {
  const params = new URLSearchParams({ scope });
  if (cursor) params.set("cursor", cursor);

  const res = await fetch(`/api/posts/feed?${params}`, {
    credentials: "include",
  });
  if (!res.ok) throw new Error();

  const data = await res.json();
  return { posts: data.posts, nextCursor: data.nextCursor };
}

export default function HomeFeed({ initial }: { initial: Page }) {
  const [scope, setScope] = useState<Scope>("all");
  const [pages, setPages] = useState<Record<Scope, Page | null>>({
    all: initial,
    following: null,
  });
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const page = pages[scope];

  async function load(target: Scope) {
    setError(null);
    try {
      const first = await fetchPage(target);
      setPages((prev) => ({ ...prev, [target]: first }));
    } catch {
      setError("Could not load posts. Please try again.");
    }
  }

  function choose(next: Scope) {
    setScope(next);
    setError(null);
    if (!pages[next]) load(next);
  }

  async function loadMore() {
    const cursor = page?.nextCursor;
    if (!cursor || loadingMore) return;

    const current = scope; // the user may switch tabs while this loads
    setLoadingMore(true);
    setError(null);

    try {
      const data = await fetchPage(current, cursor);

      setPages((prev) => {
        const old = prev[current];
        if (!old) return prev;
        const seen = new Set(old.posts.map((p) => p.id));
        return {
          ...prev,
          [current]: {
            posts: [...old.posts, ...data.posts.filter((p) => !seen.has(p.id))],
            nextCursor: data.nextCursor,
          },
        };
      });
    } catch {
      setError("Could not load more posts. Please try again.");
    } finally {
      setLoadingMore(false);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <ul className="flex items-center gap-4">
        {tabs.map((t) => (
          <li key={t.key}>
            <button
              type="button"
              aria-pressed={scope === t.key}
              onClick={() => choose(t.key)}
              className={`${scope === t.key ? "bg-primary text-background" : "bg-muted text-muted-foreground"} w-fit cursor-pointer rounded-full p-2 px-4 text-sm font-bold`}
            >
              {t.label}
            </button>
          </li>
        ))}
      </ul>

      {/* first load of a tab */}
      {page === null && !error && (
        <div role="status" aria-busy="true" className="flex flex-col gap-4">
          <span className="sr-only">Loading posts</span>
          <PostCardSkeleton />
          <PostCardSkeleton />
        </div>
      )}

      {page === null && error && (
        <div className="flex flex-col items-center gap-3 py-10">
          <p role="alert" className="text-sm font-bold text-accent">
            {error}
          </p>
          <button
            type="button"
            onClick={() => load(scope)}
            className="h-10 cursor-pointer rounded-full bg-muted px-6 text-sm font-bold"
          >
            Try again
          </button>
        </div>
      )}

      {page && page.posts.length === 0 && (
        <p className="py-10 text-center text-muted-foreground">
          {scope === "all" ? (
            "No posts yet. Be the first to post."
          ) : (
            <>
              No posts from people you follow yet.{" "}
              <Link
                href="/people"
                className="font-bold text-primary hover:underline"
              >
                Find people to follow
              </Link>
            </>
          )}
        </p>
      )}

      {page?.posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}

      {loadingMore && (
        <div role="status" aria-busy="true">
          <span className="sr-only">Loading more posts</span>
          <PostCardSkeleton />
        </div>
      )}

      {page && error && (
        <p role="alert" className="text-center text-sm font-bold text-accent">
          {error}
        </p>
      )}

      {page?.nextCursor && !loadingMore && (
        <button
          type="button"
          onClick={loadMore}
          className="mx-auto h-10 cursor-pointer rounded-full bg-muted px-6 text-sm font-bold"
        >
          View more
        </button>
      )}
    </div>
  );
}
