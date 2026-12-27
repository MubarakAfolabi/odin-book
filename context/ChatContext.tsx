"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { Conversation, Message } from "@/lib/chat";

type StartChatResult = { id: string | null; error?: string };

type ChatContextValue = {
  conversations: Conversation[];
  active: Conversation | null;
  messages: Message[];
  unreadTotal: number;
  loading: boolean;
  messagesLoading: boolean;
  error: string | null;
  openChat: (id: string) => void;
  closeChat: () => void;
  sendMessage: (text: string) => Promise<void>;
  startChat: (userId: string) => Promise<StartChatResult>;
};

const ChatContext = createContext<ChatContextValue | null>(null);

async function getJson(url: string) {
  const res = await fetch(url, { credentials: "include" });
  if (!res.ok) throw new Error();
  return res.json();
}

export function ChatProvider({ children }: { children: ReactNode }) {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const activeRef = useRef<string | null>(null);
  activeRef.current = activeId;

  const loadConversations = useCallback(async () => {
    try {
      const data = await getJson("/api/conversations");
      setConversations(data.conversations);
    } catch {
      // a failed poll is not worth interrupting the user for
    } finally {
      setLoading(false);
    }
  }, []);

  const loadMessages = useCallback(async (id: string) => {
    try {
      const data = await getJson(`/api/conversations/${id}/messages`);
      if (activeRef.current !== id) return; // the user switched chats meanwhile

      // keep messages that are still being sent
      setMessages((prev) => [
        ...data.messages,
        ...prev.filter((m) => m.id.startsWith("temp-")),
      ]);
    } catch {
      // ignore, the next poll will try again
    } finally {
      // runs on success and failure, so the skeleton never gets stuck
      if (activeRef.current === id) setMessagesLoading(false);
    }
  }, []);

  // Conversation list: refresh every 8 seconds
  useEffect(() => {
    loadConversations();
    const timer = setInterval(() => {
      if (!document.hidden) loadConversations();
    }, 8000);
    return () => clearInterval(timer);
  }, [loadConversations]);

  // Open thread: refresh every 3 seconds
  useEffect(() => {
    if (!activeId) {
      setMessages([]);
      setMessagesLoading(false);
      return;
    }
    loadMessages(activeId);
    const timer = setInterval(() => {
      if (!document.hidden) loadMessages(activeId);
    }, 3000);
    return () => clearInterval(timer);
  }, [activeId, loadMessages]);

  const openChat = useCallback((id: string) => {
    setError(null);

    // only reset the thread when switching to a different chat
    if (activeRef.current !== id) {
      setMessages([]);
      setMessagesLoading(true);
    }
    setActiveId(id);

    // the server marks it read when the thread loads, so clear the dot right away
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, unread: 0 } : c)),
    );
  }, []);

  const closeChat = useCallback(() => setActiveId(null), []);

  const sendMessage = useCallback(
    async (text: string) => {
      const content = text.trim();
      if (!content || !activeId) return;

      setError(null);
      const tempId = `temp-${crypto.randomUUID()}`;

      // show it straight away; "me" is anything that isn't the other person
      setMessages((prev) => [
        ...prev,
        {
          id: tempId,
          content,
          createdAt: new Date().toISOString(),
          senderId: "me",
        },
      ]);

      try {
        const res = await fetch(`/api/conversations/${activeId}/messages`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ content }),
        });
        if (!res.ok) throw new Error();

        const { message } = await res.json();
        setMessages((prev) => {
          const rest = prev.filter((m) => m.id !== tempId);
          return rest.some((m) => m.id === message.id)
            ? rest
            : [...rest, message];
        });
        loadConversations(); // moves this chat to the top of the list
      } catch {
        setMessages((prev) => prev.filter((m) => m.id !== tempId));
        setError("Message not sent. Please try again.");
      }
    },
    [activeId, loadConversations],
  );

  // Opens (or creates) a chat with someone. Returns the id, or the reason it failed.
  const startChat = useCallback(
    async (userId: string): Promise<StartChatResult> => {
      try {
        const res = await fetch("/api/conversations", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ userId }),
        });
        const data = await res.json().catch(() => null);

        if (!res.ok) {
          return {
            id: null,
            error:
              data?.errors?.[0]?.message ??
              data?.message ??
              "Could not start the chat",
          };
        }

        await loadConversations();
        openChat(data.conversation.id);
        return { id: data.conversation.id as string };
      } catch {
        return { id: null, error: "Network error. Please try again." };
      }
    },
    [loadConversations, openChat],
  );

  const value = useMemo<ChatContextValue>(
    () => ({
      conversations,
      active: conversations.find((c) => c.id === activeId) ?? null,
      messages,
      unreadTotal: conversations.reduce((sum, c) => sum + c.unread, 0),
      loading,
      messagesLoading,
      error,
      openChat,
      closeChat,
      sendMessage,
      startChat,
    }),
    [
      conversations,
      activeId,
      messages,
      loading,
      messagesLoading,
      error,
      openChat,
      closeChat,
      sendMessage,
      startChat,
    ],
  );

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChat() {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error("useChat must be used inside <ChatProvider>");
  return ctx;
}
