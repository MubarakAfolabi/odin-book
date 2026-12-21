"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import TimeAgo from "@/components/ui/TimeAgo";
import { markAllRead } from "@/lib/notificationActions";
import type { NotificationItem } from "@/lib/notifications";

const filters = [
  { label: "All", types: null },
  { label: "Reactions", types: ["REACTION"] },
  { label: "Comments", types: ["COMMENT"] },
  { label: "Follows", types: ["FOLLOW_ACCEPTED"] },
] as const;

// Full class names, so Tailwind can find them
const avatarColors: Record<string, string> = {
  pink: "bg-pink",
  gold: "bg-gold",
  sky: "bg-sky",
  lavender: "bg-lavender",
  mint: "bg-mint",
  lime: "bg-lime",
};

function describe(n: NotificationItem) {
  if (n.type === "COMMENT") return "commented on your post";
  if (n.type === "FOLLOW_ACCEPTED") return "accepted your follow request";
  if (n.reaction === "FIRE") return "reacted with fire to your post";
  if (n.reaction === "LAUGH") return "laughed at your post";
  return "loved your post";
}

export default function ActivityList({
  initial,
}: {
  initial: NotificationItem[];
}) {
  const router = useRouter();
  const [selected, setSelected] = useState("All");

  // Mark everything as read once the page is open. The list on screen keeps
  // its "New" section for this visit, and the badge updates after the refresh.
  useEffect(() => {
    if (!initial.some((n) => !n.read)) return;
    markAllRead().then((ok) => ok && router.refresh());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filter = filters.find((f) => f.label === selected) ?? filters[0];

  const visible = initial.filter(
    (n) =>
      !filter.types || (filter.types as readonly string[]).includes(n.type),
  );
  const newItems = visible.filter((n) => !n.read);
  const earlier = visible.filter((n) => n.read);

  return (
    <>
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

      <Section title="New" items={newItems} />
      <Section title="Earlier" items={earlier} />
    </>
  );
}

function Section({
  title,
  items,
}: {
  title: string;
  items: NotificationItem[];
}) {
  if (items.length === 0) return null;

  return (
    <section className="flex flex-col gap-2">
      <h2 className="text-sm font-bold uppercase text-muted-foreground">
        {title}
      </h2>

      <ul className="overflow-hidden rounded-lg border border-border bg-card">
        {items.map((n) => (
          <li
            key={n.id}
            className={`flex items-center gap-4 border-b border-border px-5 py-4 last:border-b-0 ${
              n.read ? "" : "bg-surface-3/50"
            }`}
          >
            <div
              className={`flex size-12 shrink-0 items-center justify-center rounded-full text-sm font-bold text-background ${avatarColors[n.actor.color] ?? "bg-muted"}`}
            >
              {`${n.actor.firstname.charAt(0)}${n.actor.lastname.charAt(0)}`.toUpperCase()}
            </div>

            <div className="min-w-0 flex-1">
              <p>
                <b>
                  {n.actor.firstname} {n.actor.lastname}
                </b>{" "}
                {describe(n)}
              </p>
              {n.preview && (
                <p className="truncate text-sm text-muted-foreground">
                  {n.preview}
                </p>
              )}
              <TimeAgo
                date={n.createdAt}
                className="text-sm text-muted-foreground"
              />
            </div>

            {!n.read && (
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
