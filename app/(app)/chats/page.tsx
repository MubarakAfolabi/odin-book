"use client";

import ChatThread from "@/components/chat/ChatThread";
import ConversationList from "@/components/chat/ConversationList";
import { useChat } from "@/context/ChatContext";

export default function ChatsPage() {
  const { active } = useChat();

  return (
    <div className="flex h-[calc(100dvh-4rem)] md:h-screen">
      <div
        className={`${active ? "hidden md:flex" : "flex"} w-full shrink-0 flex-col border-r border-border md:w-85`}
      >
        <ConversationList />
      </div>

      <div
        className={`${active ? "flex" : "hidden md:flex"} min-w-0 flex-1 flex-col`}
      >
        {active ? (
          <ChatThread />
        ) : (
          <p className="m-auto text-muted-foreground">
            Select a chat to start messaging
          </p>
        )}
      </div>
    </div>
  );
}
