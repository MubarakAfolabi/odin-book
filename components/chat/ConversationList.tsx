"use client";

import { useState } from "react";
import TimeAgo from "@/components/ui/TimeAgo";
import { useChat } from "@/context/ChatContext";
import { avatarColors, initialsOf } from "@/lib/chat";
import NewChat from "./NewChat";

export default function ConversationList() {
  const { conversations, active, openChat, loading } = useChat();
  const [query, setQuery] = useState("");

  const shown = conversations.filter((c) =>
    `${c.participant.firstname} ${c.participant.lastname}`
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );

  return (
    <>
      <div className="flex flex-col gap-3 px-5 pt-6 pb-3">
        <h1 className="text-2xl">Messages</h1>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search chats"
          placeholder="Search chats"
          className="h-11 rounded-full bg-muted px-4 text-sm text-foreground placeholder:text-muted-foreground"
        />
      </div>

      <ul className="flex-1 overflow-y-auto px-2 pb-2">
        {!loading && shown.length === 0 && (
          <li className="px-4 py-8 text-center text-sm text-muted-foreground">
            {conversations.length === 0
              ? "No chats yet. Open someone's profile and tap Message."
              : "No chats found."}
          </li>
        )}

        {shown.map((c) => {
          const isActive = active?.id === c.id;
          const last = c.lastMessage;
          const fromMe = last && last.senderId !== c.participant.id;

          return (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => openChat(c.id)}
                aria-current={isActive ? "true" : undefined}
                className={`flex w-full cursor-pointer items-center gap-3 rounded-lg p-3 text-left ${
                  isActive ? "bg-surface-3" : "hover:bg-surface-3/50"
                }`}
              >
                <div
                  className={`flex size-12 shrink-0 items-center justify-center rounded-full font-bold text-background ${avatarColors[c.participant.color] ?? "bg-muted"}`}
                >
                  {initialsOf(c.participant)}
                </div>

                <div className="min-w-0 flex-1">
                  <p className={c.unread > 0 ? "font-extrabold" : "font-bold"}>
                    {c.participant.firstname} {c.participant.lastname}
                  </p>
                  <p
                    className={`truncate text-sm ${
                      c.unread > 0 ? "text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {last
                      ? `${fromMe ? "You: " : ""}${last.content}`
                      : "No messages yet"}
                  </p>
                </div>

                <div className="flex shrink-0 flex-col items-end gap-1">
                  {last && (
                    <TimeAgo
                      date={last.createdAt}
                      className="text-xs text-muted-foreground"
                    />
                  )}
                  {c.unread > 0 && (
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-xs font-bold text-accent-foreground">
                      {c.unread}
                    </span>
                  )}
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}
