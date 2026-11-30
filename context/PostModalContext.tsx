"use client";

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ImagePlus, X } from "lucide-react";
import { authors } from "@/data/post";

const MAX = 280;

const PostModalContext = createContext<{ open: () => void } | null>(null);

export function PostModalProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const [text, setText] = useState("");
  const [link, setLink] = useState("");
  const [fileUrl, setFileUrl] = useState<string | null>(null);

  const preview = fileUrl ?? (link.trim() || null);
  const canPost = text.trim().length > 0 || preview !== null;

  const open = useCallback(() => dialogRef.current?.showModal(), []);
  const close = () => dialogRef.current?.close();

  function reset() {
    if (fileUrl) URL.revokeObjectURL(fileUrl);
    setText("");
    setLink("");
    setFileUrl(null);
  }

  function pickFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (fileUrl) URL.revokeObjectURL(fileUrl);
    setFileUrl(URL.createObjectURL(file));
    e.target.value = "";
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!canPost) return;
    // TODO: call your server action here with { text, image }
    close();
  }

  return (
    <PostModalContext.Provider value={{ open }}>
      {children}

      <dialog
        ref={dialogRef}
        onClose={reset}
        onClick={(e) => e.target === dialogRef.current && close()}
        aria-labelledby="create-post-title"
        className="m-auto w-full max-w-145 rounded-lg border border-border bg-card p-0 text-foreground backdrop:bg-backdrop/80 max-md:mb-0 max-md:max-w-none max-md:rounded-b-none"
      >
        <form onSubmit={submit}>
          <header className="flex items-center border-b border-border px-5 py-4">
            <h2 id="create-post-title" className="flex-1 text-xl">
              Create post
            </h2>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="cursor-pointer rounded-full p-2 hover:bg-muted"
            >
              <X size={20} />
            </button>
          </header>

          <div className="flex flex-col gap-4 px-5 py-5">
            <div className="flex items-center gap-3">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-lime text-sm font-bold text-background">
                {authors.idris.initials}
              </div>
              <div>
                <p className="font-bold">{authors.idris.name}</p>
                <p className="text-sm text-muted-foreground">
                  Visible to your followers
                </p>
              </div>
            </div>

            <textarea
              autoFocus
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={MAX}
              aria-label="Post text"
              placeholder="What is on your mind, Idris?"
              className="h-36 w-full resize-none bg-transparent text-xl text-foreground outline-none placeholder:text-muted-foreground"
            />

            {preview && (
              <div className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={preview}
                  alt="Attached image preview"
                  className="max-h-60 w-full rounded-lg object-cover"
                />
                <button
                  type="button"
                  aria-label="Remove image"
                  onClick={() => {
                    if (fileUrl) URL.revokeObjectURL(fileUrl);
                    setFileUrl(null);
                    setLink("");
                  }}
                  className="absolute top-2 right-2 cursor-pointer rounded-full bg-background/80 p-1.5"
                >
                  <X size={16} />
                </button>
              </div>
            )}

            <div className="flex items-center gap-4 rounded-lg border-2 border-dashed border-border-strong p-4">
              <ImagePlus size={28} className="shrink-0 text-primary" />
              <div className="flex-1">
                <p className="font-bold">Add a photo</p>
                <p className="text-sm text-muted-foreground">
                  Upload an image or paste a link below
                </p>
              </div>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="h-9 cursor-pointer rounded-full bg-secondary px-4 text-sm font-bold text-secondary-foreground"
              >
                Upload
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                onChange={pickFile}
                className="hidden"
              />
            </div>

            <input
              type="url"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              aria-label="Image link"
              placeholder="Image link (optional)"
              className="h-11 rounded-full bg-muted px-4 text-sm text-foreground placeholder:text-muted-foreground"
            />
          </div>

          <footer className="flex items-center gap-3 border-t border-border px-5 py-4">
            <span
              className={`flex-1 text-sm ${text.length >= MAX ? "text-accent" : "text-muted-foreground"}`}
            >
              {text.length} / {MAX}
            </span>
            <button
              type="button"
              onClick={close}
              className="h-10 cursor-pointer rounded-full bg-muted px-5 text-sm font-bold text-muted-foreground"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!canPost}
              className="h-10 cursor-pointer rounded-full bg-primary px-7 text-sm font-bold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
            >
              Post
            </button>
          </footer>
        </form>
      </dialog>
    </PostModalContext.Provider>
  );
}

export function useCreatePost() {
  const ctx = useContext(PostModalContext);
  if (!ctx)
    throw new Error("useCreatePost must be used inside <PostModalProvider>");
  return ctx;
}
