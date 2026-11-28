"use client";

import PopularPeople from "@/components/explore/PopularPeople";
import TrendingTags from "@/components/explore/TrendingTags";
import { useState } from "react";

export default function ExplorePage() {
  const [tags, selectedTags] = useState("Trending");

  const tagArr = ["Trending", "Latest", "People"];

  return (
    <div className="flex gap-10 mx-auto max-w-300 py-4 px-4">
      <section className="flex-1 min-w-0 flex flex-col gap-4">
        <h1 className="text-3xl mb-2">Explore</h1>

        <form>
          <input
            type="text"
            name="content"
            aria-label="Post text"
            placeholder="Search posts, people and #tags"
            className="h-11 w-full flex-1 rounded-full bg-muted px-4.5 text-sm text-foreground placeholder:text-muted-foreground"
          />
        </form>

        <ul className="flex items-center gap-4">
          {tagArr.map((tag, index) => (
            <li
              key={index}
              className={`${tags === tag ? "bg-primary text-background" : "bg-muted text-muted-foreground "} text-sm font-bold w-fit p-2 px-4 rounded-full cursor-pointer`}
              onClick={() => selectedTags(tag)}
            >
              {tag}
            </li>
          ))}
        </ul>
        <TrendingTags />
      </section>

      <aside className="hidden lg:block shrink-0">
        <PopularPeople />
      </aside>
    </div>
  );
}
