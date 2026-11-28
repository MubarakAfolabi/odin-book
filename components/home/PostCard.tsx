"use client";

import { useState } from "react";
import { authors, type Post } from "@/data/post";
import { Bookmark, Flame, Heart, MessageCircle, Smile } from "lucide-react";
import TimeAgo from "./TimeAgo";

type Reaction = "love" | "fire" | "laugh";

const reactionMap = {
  love: { label: "Love", Icon: Heart, color: "text-accent", filled: true },
  fire: { label: "Fire", Icon: Flame, color: "text-orange", filled: true },
  laugh: { label: "Laugh", Icon: Smile, color: "text-gold", filled: false },
} as const;

export default function PostCard({ post }: { post: Post }) {
  const [reactions, setReactions] = useState(post.reactions);
  const [myReaction, setMyReaction] = useState<Reaction | null>(
    post.myReaction,
  );
  const [saved, setSaved] = useState(post.saved);
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState(post.comments);
  const [commentCount, setCommentCount] = useState(post.commentCount);
  const [draft, setDraft] = useState("");

  const total = reactions.love + reactions.fire + reactions.laugh;
  const current = myReaction ? reactionMap[myReaction] : null;

  function react(type: Reaction) {
    setReactions((prev) => {
      const next = { ...prev };
      if (myReaction) next[myReaction] -= 1;
      if (myReaction !== type) next[type] += 1;
      return next;
    });
    setMyReaction((prev) => (prev === type ? null : type));
  }

  function addComment(e: React.FormEvent) {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;

    setComments((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        author: authors.idris,
        content: text,
        createdAt: new Date().toISOString(),
      },
    ]);
    setCommentCount((n) => n + 1);
    setDraft("");
  }

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-border bg-card px-5 py-4">
      <div className="flex items-center gap-3">
        <div
          className={`flex size-11 shrink-0 items-center justify-center rounded-full text-sm font-bold text-background ${post.author.color}`}
        >
          {post.author.initials}
        </div>
        <div>
          <p className="font-bold">{post.author.name}</p>
          <TimeAgo
            date={post.createdAt}
            className="text-sm text-muted-foreground"
          />
        </div>
      </div>

      <p>{post.content}</p>

      <p className="text-sm text-muted-foreground">
        {total} reactions &#183; {commentCount} comments
      </p>

      <hr className="border-muted-foreground" />

      <div className="flex items-center justify-between px-4">
        <div className="group relative">
          <button
            type="button"
            aria-pressed={myReaction !== null}
            onClick={() => react(myReaction ?? "love")}
            className={`flex h-10 cursor-pointer items-center justify-center gap-2 text-sm font-semibold ${
              current ? current.color : "text-muted-foreground"
            }`}
          >
            {current ? (
              <current.Icon
                size={20}
                fill={current.filled ? "currentColor" : "none"}
                strokeWidth={current.filled ? 2 : 2.5}
              />
            ) : (
              <Heart size={20} />
            )}
            {current ? current.label : "Like"}
          </button>

          <div
            role="group"
            aria-label="Choose a reaction"
            className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 pb-2 opacity-0 transition group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100"
          >
            <div className="flex items-center justify-between gap-6 rounded-full border border-border-strong bg-muted p-4 shadow-lg">
              {(Object.keys(reactionMap) as Reaction[]).map((type) => {
                const { label, Icon, color, filled } = reactionMap[type];
                const selected = myReaction === type;
                return (
                  <button
                    key={type}
                    type="button"
                    aria-label={label}
                    aria-pressed={selected}
                    onClick={() => react(type)}
                    className={`cursor-pointer rounded-full transition ${color} ${
                      selected ? "scale-125" : ""
                    }`}
                  >
                    <Icon
                      size={20}
                      fill={selected && filled ? "currentColor" : "none"}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <button
          type="button"
          aria-expanded={showComments}
          onClick={() => setShowComments((v) => !v)}
          className="flex h-10 cursor-pointer items-center justify-center gap-2 text-sm font-semibold text-muted-foreground"
        >
          <MessageCircle size={20} /> Comment
        </button>

        <button
          type="button"
          aria-label="Save post"
          aria-pressed={saved}
          onClick={() => setSaved((v) => !v)}
          className={`h-10 cursor-pointer gap-2 ${
            saved ? "text-primary" : "text-muted-foreground"
          }`}
        >
          <Bookmark size={20} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>

      {showComments && (
        <div className="flex flex-col gap-3">
          {comments.map((c) => (
            <div key={c.id} className="flex gap-2.5">
              <div
                className={`flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-background ${c.author.color}`}
              >
                {c.author.initials}
              </div>
              <div className="rounded-lg bg-muted px-3.5 py-2 text-sm">
                <p className="font-bold">{c.author.name}</p>
                <p>{c.content}</p>
              </div>
            </div>
          ))}

          <form onSubmit={addComment} className="flex items-center gap-2">
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              aria-label="Write a comment"
              placeholder="Write a comment"
              className="h-10 min-w-0 flex-1 rounded-full bg-muted px-4 text-sm text-foreground placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              disabled={!draft.trim()}
              className="h-10 cursor-pointer rounded-full bg-primary px-4 text-sm font-bold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
