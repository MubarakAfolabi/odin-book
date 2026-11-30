import { authors, type Author } from "@/data/post";

export type FollowStatus = "none" | "requested" | "following";

export type Person = {
  author: Author;
  status: FollowStatus;
};

export const people: Person[] = [
  { author: authors.amara, status: "none" },
  { author: authors.tunde, status: "requested" },
  { author: authors.zainab, status: "following" },
  { author: authors.chidi, status: "none" },
  { author: authors.fatima, status: "none" },
];

export const peopleFilters = ["All", "Following", "Requests"] as const;
export type PeopleFilter = (typeof peopleFilters)[number];
