import { cache } from "react";
import { cookies } from "next/headers";

export type UserProp = {
  id: string;
  firstname: string;
  lastname: string;
  username: string;
  email: string;
  color: string;
  avatar?: string | null;
};

export const getUser = cache(async (): Promise<UserProp | null> => {
  const cookieStore = await cookies();
  const res = await fetch(`${process.env.API_URL}/api/me`, {
    headers: { Cookie: cookieStore.toString() },
    cache: "no-store",
  });
  if (!res.ok) return null;
  const data: { success: boolean; user: UserProp } = await res.json();
  return data.user;
});
