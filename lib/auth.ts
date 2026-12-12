import { cache } from "react";
import { cookies } from "next/headers";

export type User = {
  id: number;
  email: string;
};

export const getUser = cache(async (): Promise<User | null> => {
  const cookieStore = await cookies();
  const res = await fetch(`${process.env.API_URL}/api/me`, {
    headers: { Cookie: cookieStore.toString() },
    cache: "no-store",
  });
  if (!res.ok) return null;
  const data: { success: boolean; user: User } = await res.json();
  return data.user;
});
