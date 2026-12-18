"use client";

import { useRef, useState } from "react";
import PersonCard from "./PersonCard";
import type { Person } from "@/lib/people";
import {
  acceptRequest,
  declineRequest,
  sendFollowRequest,
  unfollow,
} from "@/lib/followActions";

const filters = ["All", "Following", "Requests"] as const;
type Filter = (typeof filters)[number];

export default function PeopleList({ initial }: { initial: Person[] }) {
  const [list, setList] = useState(initial);
  const [filter, setFilter] = useState<Filter>("All");
  const [error, setError] = useState<string | null>(null);
  const busy = useRef(new Set<string>());

  const shown = list.filter((p) => {
    if (filter === "Following") return p.status === "following";
    if (filter === "Requests") return p.status === "requested";
    return true;
  });

  function setStatus(id: string, status: Person["status"]) {
    setList((prev) => prev.map((p) => (p.id === id ? { ...p, status } : p)));
  }

  async function respond(id: string, accept: boolean) {
    const person = list.find((p) => p.id === id);
    if (!person || busy.current.has(id)) return;

    busy.current.add(id);
    setError(null);

    const prev = person.followsYou;
    setList((l) =>
      l.map((p) =>
        p.id === id ? { ...p, followsYou: accept ? "following" : "none" } : p,
      ),
    );

    const ok = accept ? await acceptRequest(id) : await declineRequest(id);

    if (!ok) {
      setList((l) =>
        l.map((p) => (p.id === id ? { ...p, followsYou: prev } : p)),
      );
      setError("Could not update. Please try again.");
    }

    busy.current.delete(id);
  }

  async function toggle(id: string) {
    const person = list.find((p) => p.id === id);
    if (!person || busy.current.has(id)) return;

    busy.current.add(id);
    setError(null);

    const prev = person.status;
    setStatus(id, prev === "none" ? "requested" : "none");

    const ok =
      prev === "none" ? await sendFollowRequest(id) : await unfollow(id);

    if (!ok) {
      setStatus(id, prev);
      setError("Could not update. Please try again.");
    }

    busy.current.delete(id);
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
        {filters.map((f) => (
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

      {error && (
        <p role="alert" className="text-sm font-bold text-accent">
          {error}
        </p>
      )}

      {shown.length === 0 ? (
        <p className="py-10 text-center text-muted-foreground">
          Nobody here yet.
        </p>
      ) : (
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(14rem,1fr))] gap-5">
          {shown.map((p) => (
            <li key={p.id}>
              <PersonCard
                person={p}
                onToggle={() => toggle(p.id)}
                onAccept={() => respond(p.id, true)}
                onDecline={() => respond(p.id, false)}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
