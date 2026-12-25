"use client";

import { useRef, useState } from "react";
import { Bookmark, Flame, Heart, MessageCircle, Smile } from "lucide-react";
import TimeAgo from "./TimeAgo";
import type { Post } from "@/lib/posts";
import Link from "next/link";

type Reaction = "love" | "fire" | "laugh";
type Author = Post["author"];

const reactionMap = {
  love: { label: "Love", Icon: Heart, color: "text-accent", filled: true },
  fire: { label: "Fire", Icon: Flame, color: "text-orange", filled: true },
  laugh: { label: "Laugh", Icon: Smile, color: "text-gold", filled: false },
} as const;

const avatarColors: Record<string, string> = {
  pink: "bg-pink",
  gold: "bg-gold",
  sky: "bg-sky",
  lavender: "bg-lavender",
  mint: "bg-mint",
  lime: "bg-lime",
};

const colorClass = (color: string) => avatarColors[color] ?? "bg-muted";
const initialsOf = (a: Author) =>
  `${a.firstname.charAt(0)}${a.lastname.charAt(0)}`.toUpperCase();

export default function PostCard({ post }: { post: Post }) {
  const [reactions, setReactions] = useState(post.reactions);
  const [myReaction, setMyReaction] = useState<Reaction | null>(
    post.myReaction,
  );
  const [saved, setSaved] = useState(post.saved);
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState(post.comments);
  const [commentCount, setCommentCount] = useState(post.commentCount);
  const [loadedAll, setLoadedAll] = useState(false);
  const [loadingComments, setLoadingComments] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [commentError, setCommentError] = useState<string | null>(null);

  const reacting = useRef(false);
  const saving = useRef(false);

  const total = reactions.love + reactions.fire + reactions.laugh;
  const current = myReaction ? reactionMap[myReaction] : null;

  async function react(type: Reaction) {
    if (reacting.current) return;
    reacting.current = true;

    const prevReactions = reactions;
    const prevMine = myReaction;
    const next = prevMine === type ? null : type;

    const updated = { ...reactions };
    if (prevMine) updated[prevMine] -= 1;
    if (next) updated[next] += 1;
    setReactions(updated);
    setMyReaction(next);

    try {
      const res = await fetch(`/api/posts/${post.id}/reaction`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ type: next }), // null removes the reaction
      });
      if (!res.ok) throw new Error();
    } catch {
      setReactions(prevReactions);
      setMyReaction(prevMine);
    } finally {
      reacting.current = false;
    }
  }

  async function toggleSave() {
    if (saving.current) return;
    saving.current = true;

    const prev = saved;
    setSaved(!prev);

    try {
      const res = await fetch(`/api/posts/${post.id}/bookmark`, {
        method: "POST",
        credentials: "include",
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      setSaved(data.saved);
    } catch {
      setSaved(prev);
    } finally {
      saving.current = false;
    }
  }

  async function addComment(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const text = draft.trim();
    if (!text || sending) return;

    setSending(true);
    setCommentError(null);

    try {
      const res = await fetch(`/api/posts/${post.id}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ content: text }),
      });
      const data = await res.json().catch(() => null);

      if (!res.ok) {
        setCommentError(
          data?.errors?.[0]?.message ??
            data?.message ??
            "Could not send your comment",
        );
        return;
      }

      setComments((prev) => [...prev, data.comment]);
      setCommentCount((n) => n + 1);
      setDraft("");
    } catch {
      setCommentError("Network error. Please try again.");
    } finally {
      setSending(false);
    }
  }

  async function toggleComments() {
    const opening = !showComments;
    setShowComments(opening);

    if (!opening || loadedAll || loadingComments) return;

    setLoadingComments(true);
    setLoadError(null);

    try {
      const res = await fetch(`/api/posts/${post.id}/comments`, {
        credentials: "include",
      });
      if (!res.ok) throw new Error();

      const data = await res.json();
      setComments(data.comments);
      setCommentCount(data.comments.length);
      setLoadedAll(true);
    } catch {
      setLoadError("Could not load comments. Close and open to try again.");
    } finally {
      setLoadingComments(false);
    }
  }

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-border bg-card px-5 py-4">
      <div className="flex items-center gap-3">
        <Link
          href={`/profile/${post.author.username}`}
          className={`flex size-11 shrink-0 items-center justify-center rounded-full text-sm font-bold text-background ${colorClass(post.author.color)}`}
        >
          {initialsOf(post.author)}
        </Link>
        <div className="flex flex-col">
          <Link href={`/profile/${post.author.username}`} className="font-bold">
            {post.author.firstname} {post.author.lastname}
          </Link>
          <TimeAgo
            date={post.createdAt}
            className="text-sm text-muted-foreground"
          />
        </div>
      </div>

      {post.content && <p>{post.content}</p>}

      {post.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={post.image}
          alt=""
          className="max-h-96 w-full rounded-lg object-cover"
        />
      )}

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
          onClick={toggleComments}
          className="flex h-10 cursor-pointer items-center justify-center gap-2 text-sm font-semibold text-muted-foreground"
        >
          <MessageCircle size={20} /> Comment
        </button>

        <button
          type="button"
          aria-label="Save post"
          aria-pressed={saved}
          onClick={toggleSave}
          className={`h-10 cursor-pointer gap-2 ${
            saved ? "text-primary" : "text-muted-foreground"
          }`}
        >
          <Bookmark size={20} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>

      {showComments && (
        <div className="flex flex-col gap-3">
          {loadingComments && (
            <p className="text-sm text-muted-foreground">Loading comments...</p>
          )}
          {loadError && (
            <p role="alert" className="text-sm font-bold text-accent">
              {loadError}
            </p>
          )}
          {comments.map((c) => (
            <div key={c.id} className="flex gap-2.5">
              <div
                className={`flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-background ${colorClass(c.author.color)}`}
              >
                {initialsOf(c.author)}
              </div>
              <div className="rounded-lg bg-muted px-3.5 py-2 text-sm">
                <p className="font-bold">
                  {c.author.firstname} {c.author.lastname}
                </p>
                <p>{c.content}</p>
              </div>
            </div>
          ))}

          <form onSubmit={addComment} className="flex items-center gap-2">
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              maxLength={280}
              aria-label="Write a comment"
              placeholder="Write a comment"
              className="h-10 min-w-0 flex-1 rounded-full bg-muted px-4 text-sm text-foreground placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              disabled={!draft.trim() || sending}
              className="h-10 cursor-pointer rounded-full bg-primary px-4 text-sm font-bold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
            >
              {sending ? "..." : "Send"}
            </button>
          </form>

          {commentError && (
            <p role="alert" className="text-sm font-bold text-accent">
              {commentError}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
