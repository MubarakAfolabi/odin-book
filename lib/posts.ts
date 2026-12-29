import { cookies } from "next/headers";

export type Author = {
  id: string;
  firstname: string;
  lastname: string;
  username: string;
  color: string;
  avatar?: string | null;
};

export type Comment = {
  id: string;
  content: string;
  createdAt: string;
  author: Author;
};

export type Post = {
  id: string;
  author: Author;
  content: string;
  image: string | null;
  createdAt: string;
  reactions: {
    love: number;
    fire: number;
    laugh: number;
  };
  myReaction: "love" | "fire" | "laugh" | null;
  saved: boolean;
  comments: Comment[];
  commentCount: number;
};

export type Page = {
  posts: Post[];
  nextCursor: string | null;
};

async function fetchPage(path: string): Promise<Page> {
  const res = await fetch(`${process.env.API_URL}${path}`, {
    headers: { cookie: (await cookies()).toString() },
    cache: "no-store",
  });

  if (!res.ok) return { posts: [], nextCursor: null };

  const data = await res.json();
  return { posts: data.posts, nextCursor: data.nextCursor };
}

export const getUserPosts = (username: string) =>
  fetchPage(`/api/profile/${username}/posts`);

export const getSavedPosts = () => fetchPage("/api/posts/saved");
export const getLikedPosts = () => fetchPage("/api/posts/liked");
export const getFeed = (scope: "all" | "following" = "all") =>
  fetchPage(`/api/posts/feed?scope=${scope}`);
