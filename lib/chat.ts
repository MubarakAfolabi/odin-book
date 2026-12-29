export type Participant = {
  id: string;
  firstname: string;
  lastname: string;
  username: string;
  color: string;
  avatar?: string | null;
};

export type Message = {
  id: string;
  content: string;
  createdAt: string;
  senderId: string;
};

export type Conversation = {
  id: string;
  updatedAt: string;
  participant: Participant;
  lastMessage: Message | null;
  unread: number;
};

// Full class names, so Tailwind can find them
export const avatarColors: Record<string, string> = {
  pink: "bg-pink",
  gold: "bg-gold",
  sky: "bg-sky",
  lavender: "bg-lavender",
  mint: "bg-mint",
  lime: "bg-lime",
};

export const initialsOf = (p: { firstname: string; lastname: string }) =>
  `${p.firstname.charAt(0)}${p.lastname.charAt(0)}`.toUpperCase();
