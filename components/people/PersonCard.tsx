import Avatar from "@/components/ui/Avatar";
import type { Person } from "@/lib/people";
import Link from "next/link";

const button = {
  none: { label: "Follow", style: "bg-primary text-primary-foreground" },
  requested: { label: "Requested", style: "bg-muted text-muted-foreground" },
  following: {
    label: "Following",
    style: "bg-secondary text-secondary-foreground",
  },
} as const;

export default function PersonCard({
  person,
  onToggle,
  onAccept,
  onDecline,
}: {
  person: Person;
  onToggle: () => void;
  onAccept: () => void;
  onDecline: () => void;
}) {
  const fullName = `${person.firstname} ${person.lastname}`;

  const wantsToFollowYou =
    person.status === "none" && person.followsYou === "requested";
  const followBack =
    person.status === "none" && person.followsYou === "following";

  const { label, style } = followBack
    ? { label: "Follow back", style: "bg-primary text-primary-foreground" }
    : button[person.status];

  return (
    <div className="flex flex-col items-center gap-1 rounded-lg border border-border bg-card p-6 text-center">
      <Link
        href={`/profile/${person.username}`}
        className="flex flex-col items-center gap-1"
      >
        <Avatar user={person} className="mb-2 size-20 text-2xl" />

        <h2 className="text-lg">{fullName}</h2>
        <p className="mb-3 text-sm text-muted-foreground">@{person.username}</p>
      </Link>

      {wantsToFollowYou ? (
        <>
          <p className="mb-2 text-sm font-bold text-primary">
            Wants to follow you
          </p>
          <div className="flex w-full gap-2">
            <button
              type="button"
              onClick={onAccept}
              className="h-10 flex-1 cursor-pointer rounded-full bg-primary text-sm font-bold text-primary-foreground"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={onDecline}
              className="h-10 flex-1 cursor-pointer rounded-full bg-muted text-sm font-bold text-muted-foreground"
            >
              Decline
            </button>
          </div>
        </>
      ) : (
        <button
          type="button"
          onClick={onToggle}
          aria-label={`${label}: ${fullName}`}
          className={`h-10 w-full cursor-pointer rounded-full text-sm font-bold ${style}`}
        >
          {label}
        </button>
      )}
    </div>
  );
}
