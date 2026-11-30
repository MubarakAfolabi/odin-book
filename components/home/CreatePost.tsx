"use client";

import { useCreatePost } from "@/context/PostModalContext";

export default function CreatePost() {
  const { open } = useCreatePost();

  return (
    <div className="flex items-center gap-3 rounded-lg border border-border bg-card px-5 py-4">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-lime text-sm font-bold text-background">
        ID
      </div>

      <input
        type="text"
        name="content"
        onClick={open}
        aria-label="Post text"
        placeholder="What's on your mind, Idris?"
        className="h-11 min-w-0 flex-1 rounded-full bg-muted px-4.5 text-sm text-foreground placeholder:text-muted-foreground"
      />

      <button
        type="button"
        onClick={open}
        className="h-10 rounded-full bg-primary px-4.5 text-sm font-bold text-primary-foreground cursor-pointer"
      >
        Post
      </button>
    </div>
  );
}
