"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useChat } from "@/context/ChatContext";

export default function MessageButton({ userId }: { userId: string }) {
  const { startChat } = useChat();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function go() {
    setBusy(true);
    setError(null);

    const id = await startChat(userId);
    setBusy(false);

    if (id) router.push("/chats");
    else setError("You can only message people you follow or who follow you.");
  }

  return (
    <>
      <button
        type="button"
        onClick={go}
        disabled={busy}
        className="h-10 cursor-pointer rounded-full bg-muted px-4 text-sm font-bold disabled:opacity-50"
      >
        {busy ? "Opening..." : "Message"}
      </button>
      {error && (
        <p role="alert" className="text-sm font-bold text-accent">
          {error}
        </p>
      )}
    </>
  );
}
