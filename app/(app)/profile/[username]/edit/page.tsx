"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Camera } from "lucide-react";
import { authors } from "@/data/post";

const BIO_MAX = 160;
const INITIAL_ACCENT = "#A78BFA";

const swatches = [
  { name: "Violet", value: "#A78BFA" },
  { name: "Pink", value: "#FF9EC4" },
  { name: "Mint", value: "#8BE9D0" },
  { name: "Gold", value: "#FFD27A" },
  { name: "Sky", value: "#9CC2FF" },
  { name: "Lime", value: "#B6F36A" },
];

const inputClass =
  "h-11 w-full rounded-full bg-muted px-4 text-sm text-foreground placeholder:text-muted-foreground";

export default function EditProfilePage() {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState(authors.idris.name);
  const [username, setUsername] = useState(authors.idris.username);
  const [bio, setBio] = useState(
    "CS student at UNILAG. Building with Node.js and Prisma.",
  );
  const [accent, setAccent] = useState(INITIAL_ACCENT);
  const [photo, setPhoto] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

  function pickPhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (photo) URL.revokeObjectURL(photo);
    setPhoto(URL.createObjectURL(file));
    e.target.value = "";
  }

  function removePhoto() {
    if (photo) URL.revokeObjectURL(photo);
    setPhoto(null);
  }

  function pickAccent(value: string) {
    setAccent(value);
    document.documentElement.style.setProperty("--primary", value);
  }

  function cancel() {
    document.documentElement.style.setProperty("--primary", INITIAL_ACCENT);
    router.back();
  }

  // async function onSubmit(e: React.SubmitEvent<HTMLFormElement>) {
  //   e.preventDefault();
  //   setError(null);

  //   if (username.trim().length < 3) {
  //     setError("Username must be at least 3 characters");
  //     return;
  //   }

  //   setSaving(true);
  //   try {
  //     const res = await fetch("/api/users/me", {
  //       method: "PATCH",
  //       headers: { "Content-Type": "application/json" },
  //       credentials: "include",
  //       body: JSON.stringify({ name, username, bio, accent }),
  //     });

  //     if (!res.ok) {
  //       const data = await res.json().catch(() => null);
  //       setError(data?.errors?.[0]?.message ?? "Could not save your changes");
  //       return;
  //     }

  //     router.push("/profile");
  //     router.refresh();
  //   } catch {
  //     setError("Network error. Please try again.");
  //   } finally {
  //     setSaving(false);
  //   }
  // }

  return (
    <div className="mx-auto max-w-200 px-4 py-4">
      <h1 className="mb-1 text-3xl">Edit profile</h1>
      <p className="mb-5 text-muted-foreground">
        Changes show up for everyone who follows you.
      </p>

      <form onSubmit={onSubmit} className="flex flex-col gap-4">
        <section className="overflow-hidden rounded-lg border border-border bg-card">
          {/* Cover */}
          <div className="relative h-36 overflow-hidden bg-primary">
            <div className="absolute -top-10 right-12 size-44 rounded-full bg-pink" />
            <div className="absolute -bottom-11 right-48 h-24 w-52 rounded-full bg-lime" />
            <button
              type="button"
              className="absolute right-4 bottom-4 flex h-9 cursor-pointer items-center gap-2 rounded-full bg-secondary px-4 text-sm font-bold text-secondary-foreground"
              // TODO: same upload flow as the profile photo
            >
              <Camera size={16} /> Change cover
            </button>
          </div>

          <div className="px-6 pb-6">
            {/* Photo */}
            <div className="-mt-12 mb-6 flex flex-wrap items-end gap-4">
              <div className="relative">
                {photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={photo}
                    alt="Your new profile photo"
                    className="size-26 rounded-full border-4 border-card object-cover"
                  />
                ) : (
                  <div className="flex size-26 items-center justify-center rounded-full border-4 border-card bg-lime text-3xl font-bold text-background">
                    {initials}
                  </div>
                )}
                <button
                  type="button"
                  aria-label="Change photo"
                  onClick={() => fileRef.current?.click()}
                  className="absolute right-0 bottom-0 flex size-9 cursor-pointer items-center justify-center rounded-full border-3 border-card bg-primary text-primary-foreground"
                >
                  <Camera size={16} />
                </button>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  onChange={pickPhoto}
                  className="hidden"
                />
              </div>

              <div className="pb-1.5">
                <p className="font-bold">Profile photo</p>
                <p className="text-sm text-muted-foreground">
                  JPG or PNG, up to 5 MB
                </p>
              </div>

              <button
                type="button"
                onClick={removePhoto}
                disabled={!photo}
                className="ml-auto h-10 cursor-pointer rounded-full bg-muted px-4 text-sm font-bold text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
              >
                Remove photo
              </button>
            </div>

            {/* Fields */}
            <div className="flex flex-col gap-4">
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-sm font-bold text-muted-foreground"
                >
                  Display name
                </label>
                <input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={50}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="username"
                  className="mb-1.5 block text-sm font-bold text-muted-foreground"
                >
                  Username
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted-foreground">
                    @
                  </span>
                  <input
                    id="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value.toLowerCase())}
                    minLength={3}
                    maxLength={30}
                    className={`${inputClass} pl-8`}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="bio"
                  className="mb-1.5 block text-sm font-bold text-muted-foreground"
                >
                  Bio
                </label>
                <textarea
                  id="bio"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  maxLength={BIO_MAX}
                  className="h-24 w-full resize-none rounded-lg bg-muted px-4 py-3 text-sm leading-relaxed text-foreground"
                />
                <p className="mt-1.5 text-right text-sm text-muted-foreground">
                  {bio.length} / {BIO_MAX}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-lg border border-border bg-card px-6 py-5">
          <h2 className="text-lg">Theme colour</h2>
          <p className="mt-1 mb-4 text-sm text-muted-foreground">
            Used for buttons and highlights across Odin Book.
          </p>

          <div
            role="radiogroup"
            aria-label="Theme colour"
            className="flex flex-wrap gap-3.5"
          >
            {swatches.map((s) => (
              <button
                key={s.value}
                type="button"
                role="radio"
                aria-checked={accent === s.value}
                aria-label={s.name}
                onClick={() => pickAccent(s.value)}
                style={{ backgroundColor: s.value }}
                className={`size-10 cursor-pointer rounded-full ${
                  accent === s.value
                    ? "ring-2 ring-foreground ring-offset-2 ring-offset-card"
                    : ""
                }`}
              />
            ))}
          </div>
        </section>

        {error && (
          <p role="alert" className="text-sm font-bold text-accent">
            {error}
          </p>
        )}

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={cancel}
            className="h-11 cursor-pointer rounded-full bg-muted px-5 text-sm font-bold text-muted-foreground"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="h-11 cursor-pointer rounded-full bg-primary px-7 text-sm font-bold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
