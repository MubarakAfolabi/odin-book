import { avatarColors, initialsOf } from "@/lib/chat";

type Props = {
  user: {
    firstname: string;
    lastname: string;
    color: string;
    avatar?: string | null;
  };
  className?: string; // size and text size, e.g. "size-11 text-sm"
};

export default function Avatar({ user, className = "size-11 text-sm" }: Props) {
  if (user.avatar) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={user.avatar}
        alt=""
        className={`shrink-0 rounded-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full font-bold text-background ${avatarColors[user.color] ?? "bg-muted"} ${className}`}
    >
      {initialsOf(user)}
    </div>
  );
}
