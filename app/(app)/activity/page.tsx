"use client";

import { useState } from "react";
import TimeAgo from "@/components/home/TimeAgo";
import {
  activities,
  activityText,
  filters,
  type Activity,
} from "@/data/activity";

type Status = "accepted" | "declined";

export default function ActivityPage() {
  const [selected, setSelected] = useState<string>("All");
  const [items, setItems] = useState<Activity[]>(activities);

  const filter = filters.find((f) => f.label === selected) ?? filters[0];

  const visible = items.filter(
    (a) =>
      !filter.types || (filter.types as readonly string[]).includes(a.type),
  );
  const newItems = visible.filter((a) => !a.read);
  const earlier = visible.filter((a) => a.read);

  function respond(id: string, status: Status) {
    setItems((prev) =>
      prev.map((a) => (a.id === id ? { ...a, requestStatus: status } : a)),
    );
  }

  return (
    <div className="flex flex-col gap-4 mx-auto max-w-300 py-4 px-4">
      <h1 className="text-3xl mb-2">Activity</h1>

      <ul className="flex items-center gap-4">
        {filters.map((f) => (
          <li key={f.label}>
            <button
              type="button"
              aria-pressed={selected === f.label}
              onClick={() => setSelected(f.label)}
              className={`${selected === f.label ? "bg-primary text-background" : "bg-muted text-muted-foreground"} text-sm font-bold w-fit p-2 px-4 rounded-full cursor-pointer`}
            >
              {f.label}
            </button>
          </li>
        ))}
      </ul>

      {visible.length === 0 && (
        <p className="py-10 text-center text-muted-foreground">
          Nothing here yet.
        </p>
      )}

      <Section title="New" items={newItems} onRespond={respond} />
      <Section title="Earlier" items={earlier} onRespond={respond} />
    </div>
  );
}

function Section({
  title,
  items,
  onRespond,
}: {
  title: string;
  items: Activity[];
  onRespond: (id: string, status: Status) => void;
}) {
  if (items.length === 0) return null;

  return (
    <section className="flex flex-col gap-2">
      <h2 className="text-sm font-bold uppercase text-muted-foreground">
        {title}
      </h2>

      <ul className="overflow-hidden rounded-lg border border-border bg-card">
        {items.map((a) => (
          <li
            key={a.id}
            className={`flex items-center gap-4 border-b border-border px-5 py-4 last:border-b-0 ${
              a.read ? "" : "bg-surface-3/50"
            }`}
          >
            <div
              className={`flex size-12 shrink-0 items-center justify-center rounded-full text-sm font-bold text-background ${a.actor.color}`}
            >
              {a.actor.initials}
            </div>

            <div className="min-w-0 flex-1">
              <p>
                <b>{a.actor.name}</b> {activityText[a.type]}
              </p>
              {a.preview && (
                <p className="truncate text-sm text-muted-foreground">
                  {a.preview}
                </p>
              )}
              <TimeAgo
                date={a.createdAt}
                className="text-sm text-muted-foreground"
              />
            </div>

            {a.type === "follow_request" && (
              <FollowRequestActions
                status={a.requestStatus ?? "pending"}
                onAccept={() => onRespond(a.id, "accepted")}
                onDecline={() => onRespond(a.id, "declined")}
              />
            )}

            {!a.read && (
              <span
                role="img"
                aria-label="Unread"
                className="size-2.5 shrink-0 rounded-full bg-primary"
              />
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

function FollowRequestActions({
  status,
  onAccept,
  onDecline,
}: {
  status: "pending" | "accepted" | "declined";
  onAccept: () => void;
  onDecline: () => void;
}) {
  if (status === "accepted") {
    return <p className="text-sm font-bold text-success">Accepted</p>;
  }
  if (status === "declined") {
    return <p className="text-sm font-bold text-muted-foreground">Declined</p>;
  }

  return (
    <div className="flex shrink-0 gap-2">
      <button
        type="button"
        onClick={onAccept}
        className="h-9 cursor-pointer rounded-full bg-primary px-4 text-sm font-bold text-primary-foreground"
      >
        Accept
      </button>
      <button
        type="button"
        onClick={onDecline}
        className="h-9 cursor-pointer rounded-full bg-muted px-4 text-sm font-bold text-muted-foreground"
      >
        Decline
      </button>
    </div>
  );
}
