"use client";

import Avatar from "@/components/ui/Avatar";
import { useRef, useState } from "react";
import { sendFollowRequest } from "@/lib/followActions";
import type { Person } from "@/lib/people";
import Link from "next/link";

export default function WhoToFollow({ initial }: { initial: Person[] }) {
  const [items, setItems] = useState(
    initial
      .filter((p) => p.status === "none")
      .map((p) => ({ ...p, requested: false })),
  );
  const [error, setError] = useState<string | null>(null);
  const busy = useRef(new Set<string>());

  function setRequested(id: string, requested: boolean) {
    setItems((prev) =>
      prev.map((p) => (p.id === id ? { ...p, requested } : p)),
    );
  }

  async function follow(id: string) {
    if (busy.current.has(id)) return;
    busy.current.add(id);
    setError(null);

    setRequested(id, true); // update the screen first

    if (!(await sendFollowRequest(id))) {
      setRequested(id, false); // the server didn't save it, so put the button back
      setError("Could not send your request. Please try again.");
    }

    busy.current.delete(id);
  }

  if (items.length === 0) return null;

  return (
    <div className="text-white flex flex-col gap-3 rounded-lg border border-border bg-card px-5 py-4">
      <h2>Who to follow</h2>

      {error && (
        <p role="alert" className="text-sm font-bold text-accent">
          {error}
        </p>
      )}

      <ul className="flex flex-col gap-4">
        {items.map((p) => (
          <li key={p.id} className="flex items-center justify-between gap-12">
            <Link
              href={`/profile/${p.username}`}
              className="flex items-center gap-4 cursor-pointer"
            >
              <Avatar user={p} />
              <p className="font-bold">
                {p.firstname} {p.lastname}
              </p>
            </Link>

            {p.requested ? (
              <p className="text-sm font-bold text-muted-foreground">
                Requested
              </p>
            ) : (
              <button
                type="button"
                onClick={() => follow(p.id)}
                className="bg-muted text-sm font-bold p-1 px-4 rounded-full cursor-pointer"
              >
                Follow
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
