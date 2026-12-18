"use client";

import { useRef, useState } from "react";
import {
  acceptRequest,
  declineRequest,
  sendFollowRequest,
} from "@/lib/followActions";
import type { FollowRequest } from "@/lib/people";

type Status = "pending" | "accepted" | "declined";
type YouFollow = FollowRequest["youFollow"];

const avatarColors: Record<string, string> = {
  pink: "bg-pink",
  gold: "bg-gold",
  sky: "bg-sky",
  lavender: "bg-lavender",
  mint: "bg-mint",
  lime: "bg-lime",
};

export default function FollowRequests({
  initial,
}: {
  initial: FollowRequest[];
}) {
  const [items, setItems] = useState(
    initial.map((r) => ({ ...r, status: "pending" as Status })),
  );
  const [error, setError] = useState<string | null>(null);
  const busy = useRef(new Set<string>());

  function update(
    id: string,
    changes: { status?: Status; youFollow?: YouFollow },
  ) {
    setItems((prev) =>
      prev.map((r) => (r.id === id ? { ...r, ...changes } : r)),
    );
  }

  async function respond(id: string, next: "accepted" | "declined") {
    if (busy.current.has(id)) return;
    busy.current.add(id);
    setError(null);

    update(id, { status: next }); // update the screen first

    const ok =
      next === "accepted" ? await acceptRequest(id) : await declineRequest(id);

    if (!ok) {
      update(id, { status: "pending" });
      setError("Could not update. Please try again.");
    }

    busy.current.delete(id);
  }

  async function followBack(id: string) {
    if (busy.current.has(id)) return;
    busy.current.add(id);
    setError(null);

    update(id, { youFollow: "requested" });

    if (!(await sendFollowRequest(id))) {
      update(id, { youFollow: "none" });
      setError("Could not send your request. Please try again.");
    }

    busy.current.delete(id);
  }

  if (items.length === 0) return null;

  return (
    <section className="flex flex-col gap-2">
      <h2 className="text-sm font-bold uppercase text-muted-foreground">
        Follow requests
      </h2>

      {error && (
        <p role="alert" className="text-sm font-bold text-accent">
          {error}
        </p>
      )}

      <ul className="overflow-hidden rounded-lg border border-border bg-card">
        {items.map((r) => (
          <li
            key={r.id}
            className="flex items-center gap-4 border-b border-border px-5 py-4 last:border-b-0"
          >
            <div
              className={`flex size-12 shrink-0 items-center justify-center rounded-full text-sm font-bold text-background ${avatarColors[r.color] ?? "bg-muted"}`}
            >
              {`${r.firstname.charAt(0)}${r.lastname.charAt(0)}`.toUpperCase()}
            </div>

            <p className="min-w-0 flex-1">
              <b>
                {r.firstname} {r.lastname}
              </b>{" "}
              wants to follow you
            </p>

            {r.status === "pending" && (
              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onClick={() => respond(r.id, "accepted")}
                  className="h-9 cursor-pointer rounded-full bg-primary px-4 text-sm font-bold text-primary-foreground"
                >
                  Accept
                </button>
                <button
                  type="button"
                  onClick={() => respond(r.id, "declined")}
                  className="h-9 cursor-pointer rounded-full bg-muted px-4 text-sm font-bold text-muted-foreground"
                >
                  Decline
                </button>
              </div>
            )}

            {r.status === "accepted" && (
              <div className="flex shrink-0 items-center gap-3">
                <p className="text-sm font-bold text-success">Accepted</p>

                {r.youFollow === "none" && (
                  <button
                    type="button"
                    onClick={() => followBack(r.id)}
                    className="h-9 cursor-pointer rounded-full bg-primary px-4 text-sm font-bold text-primary-foreground"
                  >
                    Follow back
                  </button>
                )}
                {r.youFollow === "requested" && (
                  <p className="text-sm font-bold text-muted-foreground">
                    Requested
                  </p>
                )}
                {r.youFollow === "following" && (
                  <p className="text-sm font-bold text-muted-foreground">
                    Following
                  </p>
                )}
              </div>
            )}

            {r.status === "declined" && (
              <p className="text-sm font-bold text-muted-foreground">
                Declined
              </p>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
