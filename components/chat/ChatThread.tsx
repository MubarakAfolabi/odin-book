"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Send } from "lucide-react";
import { useChat } from "@/context/ChatContext";
import { authors } from "@/data/post";

export default function ChatThread() {
  const { active, closeChat, sendMessage } = useChat();
  const [draft, setDraft] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "end" });
  }, [active?.id, active?.messages.length]);

  if (!active) return null;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    sendMessage(draft);
    setDraft("");
  }

  return (
    <>
      <header className="flex items-center gap-3 border-b border-border px-4 py-3 md:px-5">
        <button
          type="button"
          onClick={closeChat}
          aria-label="Back to chats"
          className="cursor-pointer rounded-full p-2 hover:bg-muted md:hidden"
        >
          <ArrowLeft size={20} />
        </button>

        <div
          className={`relative flex size-11 shrink-0 items-center justify-center rounded-full font-bold text-background ${active.participant.color}`}
        >
          {active.participant.initials}
          {active.online && (
            <span className="absolute right-0 bottom-0 size-3 rounded-full border-2 border-background bg-online" />
          )}
        </div>

        <div>
          <p className="font-bold">{active.participant.name}</p>
          <p className="text-sm text-muted-foreground">
            {active.online ? "Active now" : "Offline"}
          </p>
        </div>
      </header>

      <div className="flex flex-1 flex-col overflow-y-auto p-4 md:p-6">
        <div className="mt-auto flex flex-col gap-1">
          {active.messages.map((m) => {
            const mine = m.senderId === authors.idris.id;
            return (
              <p
                key={m.id}
                className={`max-w-[80%] rounded-2xl px-4 py-2 md:max-w-[62%] ${
                  mine
                    ? "self-end bg-primary text-primary-foreground"
                    : "self-start bg-muted"
                }`}
              >
                {m.content}
              </p>
            );
          })}
          <div ref={bottomRef} />
        </div>
      </div>

      <form
        onSubmit={submit}
        className="flex items-center gap-2 border-t border-border p-4"
      >
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          aria-label="Write a message"
          placeholder="Write a message"
          className="h-11 min-w-0 flex-1 rounded-full bg-muted px-4 text-sm text-foreground placeholder:text-muted-foreground"
        />
        <button
          type="submit"
          disabled={!draft.trim()}
          aria-label="Send message"
          className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Send size={20} />
        </button>
      </form>
    </>
  );
}
