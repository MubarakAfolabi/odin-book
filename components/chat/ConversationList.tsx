"use client";

import { useState } from "react";
import { useChat } from "@/context/ChatContext";

export default function ConversationList() {
  const { conversations, active, openChat } = useChat();
  const [query, setQuery] = useState("");

  const shown = conversations.filter((c) =>
    c.participant.name.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <>
      <div className="flex flex-col gap-3 px-5 py-4">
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
        {shown.length === 0 && (
          <li className="py-8 text-center text-sm text-muted-foreground">
            No chats found.
          </li>
        )}

        {shown.map((c) => {
          const last = c.messages.at(-1);
          const isActive = active?.id === c.id;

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
                  className={`relative flex size-12 shrink-0 items-center justify-center rounded-full font-bold text-background ${c.participant.color}`}
                >
                  {c.participant.initials}
                  {c.online && (
                    <span
                      aria-label="Online"
                      className="absolute right-0 bottom-0 size-3 rounded-full border-2 border-background bg-online"
                    />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className={c.unread > 0 ? "font-extrabold" : "font-bold"}>
                    {c.participant.name}
                  </p>
                  <p
                    className={`truncate text-sm ${
                      c.unread > 0 ? "text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {last?.content}
                  </p>
                </div>

                {c.unread > 0 && (
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-xs font-bold text-accent-foreground">
                    {c.unread}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}
