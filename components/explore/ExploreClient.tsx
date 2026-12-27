"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import PostCard from "@/components/ui/PostCard";
import { PostCardSkeleton, RowSkeleton } from "@/components/ui/skeletons";
import { sendFollowRequest, unfollow } from "@/lib/followActions";
import { avatarColors, initialsOf } from "@/lib/chat";
import type { Tag } from "@/lib/explore";
import type { Person } from "@/lib/people";
import type { Post } from "@/lib/posts";

const tabs = ["Trending", "Latest", "People"] as const;
type Tab = (typeof tabs)[number];

export default function ExploreClient({
  initialPosts,
  tags,
}: {
  initialPosts: Post[];
  tags: Tag[];
}) {
  const [tab, setTab] = useState<Tab>("Trending");
  const [query, setQuery] = useState("");
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [people, setPeople] = useState<Person[]>([]);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const first = useRef(true);

  const q = query.trim();
  const sort = tab === "Trending" ? "trending" : "latest";

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }

    const controller = new AbortController();

    const timer = setTimeout(
      async () => {
        setLoading(true);
        setError(null);

        // 1. clear the old results, so the placeholders replace them
        //    instead of sitting under posts from the previous search
        if (tab === "People") setPeople([]);
        else setPosts([]);

        try {
          const url =
            tab === "People"
              ? `/api/explore/people?q=${encodeURIComponent(q)}`
              : `/api/explore/posts?sort=${sort}&q=${encodeURIComponent(q)}`;

          const res = await fetch(url, {
            credentials: "include",
            signal: controller.signal,
          });
          if (!res.ok) throw new Error();
          const data = await res.json();

          if (tab === "People") {
            setPeople(data.people);
          } else {
            setPosts(data.posts);
            setNextCursor(data.nextCursor);
          }
        } catch (err) {
          if ((err as Error).name !== "AbortError") {
            setError("Could not load results. Please try again.");
          }
        } finally {
          if (!controller.signal.aborted) setLoading(false);
        }
      },
      q ? 300 : 0,
    );

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [tab, q, sort]);

  async function loadMore() {
    if (!nextCursor || loading) return;
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        `/api/explore/posts?sort=${sort}&q=${encodeURIComponent(q)}&cursor=${encodeURIComponent(nextCursor)}`,
        { credentials: "include" },
      );
      if (!res.ok) throw new Error();
      const data = await res.json();

      setPosts((prev) => [...prev, ...data.posts]);
      setNextCursor(data.nextCursor);
    } catch {
      setError("Could not load more posts. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function searchTag(tag: string) {
    setQuery(tag);
    setTab("Latest");
  }

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-3xl">Explore</h1>

      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Search posts, people and tags"
        placeholder="Search posts, people and #tags"
        className="h-13 rounded-full bg-muted px-5 text-base text-foreground placeholder:text-muted-foreground"
      />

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

      {error && (
        <p role="alert" className="text-sm font-bold text-accent">
          {error}
        </p>
      )}

      {tab === "Trending" && !q && tags.length > 0 && (
        <section className="rounded-lg border border-border bg-card">
          <h2 className="px-5 pt-4 pb-2 text-base">Trending tags</h2>
          <ul>
            {tags.map((t, i) => (
              <li
                key={t.tag}
                className="border-t border-border first:border-t-0"
              >
                <button
                  type="button"
                  onClick={() => searchTag(t.tag)}
                  className="flex w-full cursor-pointer items-center gap-4 px-5 py-3 text-left hover:bg-surface-3/50"
                >
                  <span className="w-5 text-lg font-bold text-muted-foreground">
                    {i + 1}
                  </span>
                  <span className="flex-1">
                    <b className="block text-primary">{t.tag}</b>
                    <span className="text-sm text-muted-foreground">
                      {t.count} {t.count === 1 ? "post" : "posts"} this week
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {tab === "People" ? (
        <>
          {people.length === 0 && !loading && !error && (
            <p className="py-10 text-center text-muted-foreground">
              No people found.
            </p>
          )}
          <ul className="flex flex-col gap-3">
            {people.map((p) => (
              <PersonRow key={p.id} person={p} />
            ))}
          </ul>
        </>
      ) : (
        <section className="flex flex-col gap-4">
          {posts.length === 0 && !loading && !error && (
            <p className="py-10 text-center text-muted-foreground">
              {q ? `No posts found for "${q}".` : "Nothing here yet."}
            </p>
          )}

          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}

          {nextCursor && !loading && (
            <button
              type="button"
              onClick={loadMore}
              className="mx-auto h-10 cursor-pointer rounded-full bg-muted px-6 text-sm font-bold"
            >
              View more
            </button>
          )}
        </section>
      )}

      {loading && (
        <div role="status" aria-busy="true" className="flex flex-col gap-4">
          <span className="sr-only">Loading results</span>
          {tab === "People" ? (
            <div className="overflow-hidden rounded-lg border border-border bg-card">
              {[0, 1, 2].map((i) => (
                <RowSkeleton key={i} />
              ))}
            </div>
          ) : (
            <>
              <PostCardSkeleton />
              <PostCardSkeleton />
            </>
          )}
        </div>
      )}
    </div>
  );
}

function PersonRow({ person }: { person: Person }) {
  const [status, setStatus] = useState(person.status);
  const [busy, setBusy] = useState(false);

  async function toggle() {
    if (busy) return;
    setBusy(true);

    const prev = status;
    setStatus(prev === "none" ? "requested" : "none");

    const ok =
      prev === "none"
        ? await sendFollowRequest(person.id)
        : await unfollow(person.id);
    if (!ok) setStatus(prev);

    setBusy(false);
  }

  const label =
    status === "none"
      ? "Follow"
      : status === "requested"
        ? "Requested"
        : "Following";
  const style =
    status === "none"
      ? "bg-primary text-primary-foreground"
      : status === "requested"
        ? "bg-muted text-muted-foreground"
        : "bg-secondary text-secondary-foreground";

  return (
    <li className="flex items-center gap-4 rounded-lg border border-border bg-card px-5 py-4">
      <Link
        href={`/profile/${person.username}`}
        className="flex min-w-0 flex-1 items-center gap-4"
      >
        <div
          className={`flex size-12 shrink-0 items-center justify-center rounded-full font-bold text-background ${avatarColors[person.color] ?? "bg-muted"}`}
        >
          {initialsOf(person)}
        </div>
        <div className="min-w-0">
          <p className="truncate font-bold">
            {person.firstname} {person.lastname}
          </p>
          <p className="truncate text-sm text-muted-foreground">
            @{person.username}
          </p>
        </div>
      </Link>

      <button
        type="button"
        onClick={toggle}
        disabled={busy}
        className={`h-9 shrink-0 cursor-pointer rounded-full px-4 text-sm font-bold disabled:opacity-50 ${style}`}
      >
        {label}
      </button>
    </li>
  );
}
