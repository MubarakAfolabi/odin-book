"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { conversations as initial, type Conversation } from "@/data/chats";
import { authors } from "@/data/post";

type ChatContextValue = {
  conversations: Conversation[];
  active: Conversation | null;
  unreadTotal: number;
  openChat: (id: string) => void;
  closeChat: () => void;
  sendMessage: (text: string) => void;
};

const ChatContext = createContext<ChatContextValue | null>(null);

export function ChatProvider({ children }: { children: ReactNode }) {
  const [list, setList] = useState<Conversation[]>(initial);
  const [activeId, setActiveId] = useState<string | null>(null);

  const openChat = useCallback((id: string) => {
    setActiveId(id);
    setList((prev) => prev.map((c) => (c.id === id ? { ...c, unread: 0 } : c)));
  }, []);

  const closeChat = useCallback(() => setActiveId(null), []);

  const sendMessage = useCallback(
    (text: string) => {
      const content = text.trim();
      if (!content || !activeId) return;

      const message = {
        id: crypto.randomUUID(),
        senderId: authors.idris.id,
        content,
        createdAt: new Date().toISOString(),
      };

      setList((prev) =>
        prev.map((c) =>
          c.id === activeId ? { ...c, messages: [...c.messages, message] } : c,
        ),
      );
    },
    [activeId],
  );

  const value = useMemo<ChatContextValue>(() => {
    const lastTime = (c: Conversation) =>
      new Date(c.messages.at(-1)?.createdAt ?? 0).getTime();

    return {
      conversations: [...list].sort((a, b) => lastTime(b) - lastTime(a)),
      active: list.find((c) => c.id === activeId) ?? null,
      unreadTotal: list.reduce((sum, c) => sum + c.unread, 0),
      openChat,
      closeChat,
      sendMessage,
    };
  }, [list, activeId, openChat, closeChat, sendMessage]);

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChat() {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error("useChat must be used inside <ChatProvider>");
  return ctx;
}
