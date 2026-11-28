// data/activity.ts
import { authors, type Author } from "@/data/post";

export type ActivityType =
  | "reaction"
  | "comment"
  | "mention"
  | "follow"
  | "follow_request";

export type Activity = {
  id: string;
  type: ActivityType;
  actor: Author; // the person who did it
  createdAt: string; // ISO date
  read: boolean;
  postId?: string; // the post it is about
  reaction?: "love" | "fire" | "laugh";
  preview?: string; // comment or post text
  requestStatus?: "pending" | "accepted" | "declined"; // follow_request only
};

export const activities: Activity[] = [
  {
    id: "a1",
    type: "reaction",
    actor: authors.amara,
    createdAt: "2026-11-28T10:58:00Z",
    read: false,
    postId: "p4",
    reaction: "love",
    preview: "Hello Odin Book. First post from my own profile.",
  },
  {
    id: "a2",
    type: "comment",
    actor: authors.tunde,
    createdAt: "2026-11-28T10:00:00Z",
    read: false,
    postId: "p4",
    preview: "Congrats on the deploy",
  },
  {
    id: "a3",
    type: "follow_request",
    actor: authors.fatima,
    createdAt: "2026-11-28T08:00:00Z",
    read: false,
    requestStatus: "pending",
  },
  {
    id: "a4",
    type: "mention",
    actor: authors.chidi,
    createdAt: "2026-11-27T14:20:00Z",
    read: true,
    postId: "p2",
    preview:
      "Prisma migrations finally make sense after the third attempt. thanks @idris!",
  },
  {
    id: "a5",
    type: "follow",
    actor: authors.zainab,
    createdAt: "2026-11-26T11:00:00Z",
    read: true,
  },
];

/** Sentence shown next to the actor's name */
export const activityText: Record<ActivityType, string> = {
  reaction: "reacted to your post",
  comment: "commented on your post",
  mention: "mentioned you in a post",
  follow: "started following you",
  follow_request: "wants to follow you",
};

export const filters = [
  { label: "All", types: null },
  { label: "Mentions", types: ["mention"] },
  { label: "Follows", types: ["follow", "follow_request"] },
] as const;
