// data/posts.ts

export type Author = {
  id: string;
  name: string;
  username: string;
  initials: string;
  color:
    | "bg-pink"
    | "bg-gold"
    | "bg-sky"
    | "bg-lavender"
    | "bg-mint"
    | "bg-lime";
};

export type Comment = {
  id: string;
  author: Author;
  content: string;
  createdAt: string; // ISO date
};

export type Post = {
  id: string;
  author: Author;
  content: string;
  image?: string;
  createdAt: string; // ISO date
  reactions: { love: number; fire: number; laugh: number };
  myReaction: "love" | "fire" | "laugh" | null;
  saved: boolean;
  comments: Comment[];
  commentCount: number;
};

export const authors: Record<string, Author> = {
  idris: {
    id: "u1",
    name: "Idris Afolabi",
    username: "idris",
    initials: "ID",
    color: "bg-lime",
  },
  amara: {
    id: "u2",
    name: "Amara Okafor",
    username: "amara",
    initials: "AO",
    color: "bg-pink",
  },
  tunde: {
    id: "u3",
    name: "Tunde Bakare",
    username: "tunde",
    initials: "TB",
    color: "bg-gold",
  },
  zainab: {
    id: "u4",
    name: "Zainab Musa",
    username: "zainab",
    initials: "ZM",
    color: "bg-mint",
  },
  chidi: {
    id: "u5",
    name: "Chidi Eze",
    username: "chidi",
    initials: "CE",
    color: "bg-sky",
  },
  fatima: {
    id: "u6",
    name: "Fatima Bello",
    username: "fatima",
    initials: "FB",
    color: "bg-lavender",
  },
};

export const posts: Post[] = [
  {
    id: "p1",
    author: authors.amara,
    content:
      "Just deployed my first full-stack app. Shipping beats perfecting every time.",
    createdAt: "2026-11-28T10:40:00Z",
    reactions: { love: 15, fire: 6, laugh: 3 },
    myReaction: "love",
    saved: false,
    commentCount: 3,
    comments: [
      {
        id: "c1",
        author: authors.tunde,
        content: "Congrats! The seed script saved me hours too.",
        createdAt: "2026-11-28T10:45:00Z",
      },
    ],
  },
  {
    id: "p2",
    author: authors.chidi,
    content:
      "Prisma migrations finally make sense after the third attempt. #prisma #nextjs thanks @amara!",
    image: "/images/prisma-post.jpg",
    createdAt: "2026-11-28T08:30:00Z",
    reactions: { love: 7, fire: 3, laugh: 1 },
    myReaction: null,
    saved: true,
    commentCount: 1,
    comments: [
      {
        id: "c2",
        author: authors.zainab,
        content: "Which part clicked for you?",
        createdAt: "2026-11-28T09:02:00Z",
      },
    ],
  },
  {
    id: "p3",
    author: authors.zainab,
    content:
      "Day 12 of #buildinpublic: finished the follow request flow. Accept, decline and pending states all work.",
    createdAt: "2026-11-27T16:10:00Z",
    reactions: { love: 9, fire: 4, laugh: 0 },
    myReaction: "fire",
    saved: false,
    commentCount: 0,
    comments: [],
  },
  {
    id: "p4",
    author: authors.idris,
    content: "Hello Odin Book. First post from my own profile.",
    createdAt: "2026-11-27T09:00:00Z",
    reactions: { love: 5, fire: 0, laugh: 0 },
    myReaction: null,
    saved: false,
    commentCount: 0,
    comments: [],
  },
];
