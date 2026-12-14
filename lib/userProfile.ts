import { cookies } from "next/headers";

export type UserProfile = {
  id: string;
  username: string;
  firstname: string;
  lastname: string;
  email: string;
  bio: string;
  color: string;
  accent: string;
  createdAt: string;
  _count: {
    posts: number;
    followers: number;
    following: number;
  };
};

export async function getUserProfile(
  username: string,
): Promise<UserProfile | null> {
  const res = await fetch(`${process.env.API_URL}/api/profile/${username}`, {
    headers: { cookie: (await cookies()).toString() },
    cache: "no-store",
  });

  if (!res.ok) return null;
  return (await res.json()).profile;
}
