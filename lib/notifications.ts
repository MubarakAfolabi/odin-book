import { cookies } from "next/headers";

export type NotificationItem = {
  id: string;
  type: "REACTION" | "COMMENT" | "FOLLOW_ACCEPTED";
  read: boolean;
  createdAt: string;
  reaction: "LOVE" | "FIRE" | "LAUGH" | null;
  preview: string | null;
  postId: string | null;
  actor: {
    id: string;
    firstname: string;
    lastname: string;
    username: string;
    color: string;
    avatar?: string | null;
  };
};

async function get(path: string) {
  return fetch(`${process.env.API_URL}${path}`, {
    headers: { cookie: (await cookies()).toString() },
    cache: "no-store",
  });
}

export async function getNotifications(): Promise<NotificationItem[]> {
  const res = await get("/api/notifications");
  if (!res.ok) return [];
  return (await res.json()).notifications;
}

export async function getUnreadCount(): Promise<number> {
  const res = await get("/api/notifications/unread-count");
  if (!res.ok) return 0;
  return (await res.json()).count;
}
