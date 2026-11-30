import type { Person } from "@/data/people";

const button = {
  none: {
    label: "Follow",
    style: "bg-primary text-primary-foreground",
  },
  requested: {
    label: "Requested",
    style: "bg-muted text-muted-foreground",
  },
  following: {
    label: "Following",
    style: "bg-secondary text-secondary-foreground",
  },
} as const;

export default function PersonCard({
  person,
  onToggle,
}: {
  person: Person;
  onToggle: () => void;
}) {
  const { author, status } = person;
  const { label, style } = button[status];

  return (
    <div className="flex flex-col items-center gap-1 rounded-lg border border-border bg-card p-6 text-center">
      <div
        className={`mb-2 flex size-20 items-center justify-center rounded-full text-2xl font-bold text-background ${author.color}`}
      >
        {author.initials}
      </div>

      <h2 className="text-lg">{author.name}</h2>
      <p className="mb-3 text-sm text-muted-foreground">@{author.username}</p>

      <button
        type="button"
        onClick={onToggle}
        aria-label={`${label}: ${author.name}`}
        className={`h-10 w-full cursor-pointer rounded-full text-sm font-bold ${style}`}
      >
        {label}
      </button>
    </div>
  );
}
