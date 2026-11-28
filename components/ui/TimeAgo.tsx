"use client";

import { useEffect, useState } from "react";
import { formatDistanceToNowStrict, format } from "date-fns";

export default function TimeAgo({
  date,
  className,
}: {
  date: string;
  className?: string;
}) {
  const [text, setText] = useState<string | null>(null);

  useEffect(() => {
    const update = () =>
      setText(formatDistanceToNowStrict(new Date(date), { addSuffix: true }));

    update();
    const id = setInterval(update, 60_000); // refresh every minute
    return () => clearInterval(id);
  }, [date]);

  const d = new Date(date);

  return (
    <time
      dateTime={date}
      title={text ? format(d, "d MMM yyyy, h:mm a") : undefined}
      suppressHydrationWarning
      className={className}
    >
      {text ?? format(d, "d MMM yyyy")}
    </time>
  );
}
