import { authors, type Author } from "@/data/post";

export type Message = {
  id: string;
  senderId: string;
  content: string;
  createdAt: string; // ISO date
};

export type Conversation = {
  id: string;
  participant: Author;
  online: boolean;
  unread: number;
  messages: Message[];
};

const me = authors.idris.id;

export const conversations: Conversation[] = [
  {
    id: "c1",
    participant: authors.amara,
    online: true,
    unread: 0,
    messages: [
      {
        id: "m1",
        senderId: authors.amara.id,
        content: "Hey Idris! Saw your Odin Book design. Looks great.",
        createdAt: "2026-11-28T10:42:00Z",
      },
      {
        id: "m2",
        senderId: me,
        content: "Thanks Amara! Working on the chat page now",
        createdAt: "2026-11-28T10:43:00Z",
      },
      {
        id: "m3",
        senderId: authors.amara.id,
        content: "Nice, will it show who is online?",
        createdAt: "2026-11-28T10:43:30Z",
      },
      {
        id: "m4",
        senderId: me,
        content: "Yes, with a green dot on the avatar",
        createdAt: "2026-11-28T10:44:00Z",
      },
    ],
  },
  {
    id: "c2",
    participant: authors.tunde,
    online: true,
    unread: 1,
    messages: [
      {
        id: "m5",
        senderId: authors.tunde.id,
        content: "Congrats on the deploy",
        createdAt: "2026-11-28T09:30:00Z",
      },
    ],
  },
  {
    id: "c3",
    participant: authors.zainab,
    online: false,
    unread: 0,
    messages: [
      {
        id: "m6",
        senderId: authors.zainab.id,
        content: "Sent you the repo link",
        createdAt: "2026-11-28T07:50:00Z",
      },
    ],
  },
  {
    id: "c4",
    participant: authors.chidi,
    online: false,
    unread: 0,
    messages: [
      {
        id: "m7",
        senderId: authors.chidi.id,
        content: "See you Monday",
        createdAt: "2026-11-27T15:00:00Z",
      },
    ],
  },
  {
    id: "c5",
    participant: authors.fatima,
    online: false,
    unread: 0,
    messages: [
      {
        id: "m8",
        senderId: me,
        content: "Thanks!",
        createdAt: "2026-11-26T12:00:00Z",
      },
    ],
  },
];
