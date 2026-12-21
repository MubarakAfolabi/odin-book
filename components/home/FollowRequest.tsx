"use client";

import { useRef, useState } from "react";
import { acceptRequest } from "@/lib/followActions";
import type { FollowRequest as FollowRequestType } from "@/lib/people";

const avatarColors: Record<string, string> = {
  pink: "bg-pink",
  gold: "bg-gold",
  sky: "bg-sky",
  lavender: "bg-lavender",
  mint: "bg-mint",
  lime: "bg-lime",
};

export default function FollowRequest({
  initial,
}: {
  initial: FollowRequestType[];
}) {
  const [items, setItems] = useState(
    initial.map((r) => ({ ...r, accepted: false })),
  );
  const [error, setError] = useState<string | null>(null);
  const busy = useRef(new Set<string>());

  function setAccepted(id: string, accepted: boolean) {
    setItems((prev) => prev.map((r) => (r.id === id ? { ...r, accepted } : r)));
  }

  async function accept(id: string) {
    if (busy.current.has(id)) return;
    busy.current.add(id);
    setError(null);

    setAccepted(id, true); // update the screen first

    if (!(await acceptRequest(id))) {
      setAccepted(id, false); // the server didn't save it, so put the button back
      setError("Could not accept. Please try again.");
    }

    busy.current.delete(id);
  }

  if (items.length === 0) return null;

  return (
    <div className="text-white flex flex-col gap-3 rounded-lg border border-border bg-card px-5 py-4">
      <h2>Follow request</h2>

      {error && (
        <p role="alert" className="text-sm font-bold text-accent">
          {error}
        </p>
      )}

      <ul className="flex flex-col gap-4">
        {items.map((r) => (
          <li key={r.id} className="flex items-center justify-between gap-12">
            <div className="flex items-center gap-4">
              <div
                className={`flex size-11 shrink-0 items-center justify-center rounded-full text-sm font-bold text-background ${avatarColors[r.color] ?? "bg-muted"}`}
              >
                {`${r.firstname.charAt(0)}${r.lastname.charAt(0)}`.toUpperCase()}
              </div>
              <p className="font-bold">
                {r.firstname} {r.lastname}
              </p>
            </div>

            {r.accepted ? (
              <p className="text-sm font-bold text-success">Accepted</p>
            ) : (
              <button
                type="button"
                onClick={() => accept(r.id)}
                className="bg-primary text-background text-sm font-bold p-1 px-4 rounded-full cursor-pointer"
              >
                Accept
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
