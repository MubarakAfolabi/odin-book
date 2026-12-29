import { cookies } from "next/headers";

export type Person = {
  id: string;
  firstname: string;
  lastname: string;
  username: string;
  color: string;
  avatar?: string | null;
  status: "none" | "following" | "requested";
  followsYou: "none" | "following" | "requested";
};

export type FollowRequest = {
  id: string;
  firstname: string;
  lastname: string;
  username: string;
  color: string;
  avatar?: string | null;
  createdAt: string;
  youFollow: "none" | "following" | "requested";
};

export async function getPeople(): Promise<Person[]> {
  const res = await fetch(`${process.env.API_URL}/api/people`, {
    headers: { cookie: (await cookies()).toString() },
    cache: "no-store",
  });

  if (!res.ok) return [];
  return (await res.json()).people;
}

export async function getFollowRequests(): Promise<FollowRequest[]> {
  const res = await fetch(`${process.env.API_URL}/api/people/requests`, {
    headers: { cookie: (await cookies()).toString() },
    cache: "no-store",
  });

  if (!res.ok) return [];
  return (await res.json()).requests;
}
