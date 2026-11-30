"use client";

import { useState } from "react";
import PersonCard from "@/components/people/PersonCard";
import {
  people as initial,
  peopleFilters,
  type FollowStatus,
  type PeopleFilter,
} from "@/data/people";

export default function PeoplePage() {
  const [list, setList] = useState(initial);
  const [filter, setFilter] = useState<PeopleFilter>("All");

  const shown = list.filter((p) => {
    if (filter === "Following") return p.status === "following";
    if (filter === "Requests") return p.status === "requested";
    return true;
  });

  // Follow -> Requested, Requested -> cancel, Following -> unfollow
  function toggle(id: string) {
    setList((prev) =>
      prev.map((p) => {
        if (p.author.id !== id) return p;
        const next: FollowStatus = p.status === "none" ? "requested" : "none";
        return { ...p, status: next };
      }),
    );
  }

  return (
    <div className="mx-auto flex max-w-300 flex-col gap-4 px-4 py-4">
      <div>
        <h1 className="mb-1 text-3xl">People</h1>
        <p className="text-muted-foreground">
          Find friends and send follow requests.
        </p>
      </div>

      <ul className="flex items-center gap-4">
        {peopleFilters.map((f) => (
          <li key={f}>
            <button
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={`${filter === f ? "bg-primary text-background" : "bg-muted text-muted-foreground"} w-fit cursor-pointer rounded-full p-2 px-4 text-sm font-bold`}
            >
              {f}
            </button>
          </li>
        ))}
      </ul>

      {shown.length === 0 ? (
        <p className="py-10 text-center text-muted-foreground">
          Nobody here yet.
        </p>
      ) : (
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(14rem,1fr))] gap-5">
          {shown.map((p) => (
            <li key={p.author.id}>
              <PersonCard person={p} onToggle={() => toggle(p.author.id)} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
