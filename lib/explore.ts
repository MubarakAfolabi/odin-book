import { cookies } from "next/headers";
import type { Page } from "@/lib/posts";
import type { Person } from "@/lib/people";

export type Tag = { tag: string; count: number };

async function get(path: string) {
  return fetch(`${process.env.API_URL}${path}`, {
    headers: { cookie: (await cookies()).toString() },
    cache: "no-store",
  });
}

export async function getTrendingPosts(): Promise<Page> {
  const res = await get("/api/explore/posts?sort=trending");
  if (!res.ok) return { posts: [], nextCursor: null };
  const data = await res.json();
  return { posts: data.posts, nextCursor: data.nextCursor };
}

export async function getTrendingTags(): Promise<Tag[]> {
  const res = await get("/api/explore/tags");
  if (!res.ok) return [];
  return (await res.json()).tags;
}

export async function getPopularPeople(): Promise<Person[]> {
  const res = await get("/api/explore/people");
  if (!res.ok) return [];
  return (await res.json()).people;
}
