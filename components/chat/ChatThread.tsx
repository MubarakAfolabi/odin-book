"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Send } from "lucide-react";
import Skeleton from "@/components/ui/Skeleton";
import { useChat } from "@/context/ChatContext";
import { avatarColors, initialsOf } from "@/lib/chat";

export default function ChatThread() {
  const { active, messages, messagesLoading, error, closeChat, sendMessage } =
    useChat();
  const [draft, setDraft] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  // Scroll to the newest message when the chat opens or one arrives
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "end" });
  }, [active?.id, messages.length]);

  if (!active) return null;
  const person = active.participant;

  function submit(e: React.SubmitEvent<HTMLFormElement>) {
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
          className={`flex size-11 shrink-0 items-center justify-center rounded-full font-bold text-background ${avatarColors[person.color] ?? "bg-muted"}`}
        >
          {initialsOf(person)}
        </div>

        <div>
          <p className="font-bold">
            {person.firstname} {person.lastname}
          </p>
          <p className="text-sm text-muted-foreground">@{person.username}</p>
        </div>
      </header>

      <div className="flex flex-1 flex-col overflow-y-auto p-4 md:p-6">
        <div className="mt-auto flex flex-col gap-1">
          {messagesLoading && messages.length === 0 && (
            <div role="status" aria-busy="true" className="flex flex-col gap-2">
              <span className="sr-only">Loading messages</span>
              <Skeleton className="h-10 w-48 self-start rounded-2xl" />
              <Skeleton className="h-10 w-56 self-end rounded-2xl" />
              <Skeleton className="h-10 w-40 self-start rounded-2xl" />
              <Skeleton className="h-10 w-52 self-end rounded-2xl" />
            </div>
          )}

          {messages.length === 0 && !messagesLoading && (
            <p className="py-6 text-center text-sm text-muted-foreground">
              Say hi to {person.firstname}.
            </p>
          )}

          {messages.map((m) => {
            const mine = m.senderId !== person.id;
            return (
              <p
                key={m.id}
                className={`max-w-[80%] break-words rounded-2xl px-4 py-2 md:max-w-[62%] ${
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

      {error && (
        <p role="alert" className="px-4 pb-2 text-sm font-bold text-accent">
          {error}
        </p>
      )}

      <form
        onSubmit={submit}
        className="flex items-center gap-2 border-t border-border p-4"
      >
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          maxLength={1000}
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
