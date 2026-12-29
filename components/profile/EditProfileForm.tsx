"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AvatarPicker from "@/components/profile/AvatarPicker";

const BIO_MAX = 160;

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

export type ProfileData = {
  firstname: string;
  lastname: string;
  username: string;
  bio: string;
  accent: string;
  // color: string;
  avatar?: string | null;
};

export default function EditProfileForm({ profile }: { profile: ProfileData }) {
  const router = useRouter();

  const [firstname, setFirstName] = useState(profile.firstname);
  const [lastname, setLastName] = useState(profile.lastname);
  const [bio, setBio] = useState(profile.bio);
  const [accent, setAccent] = useState(profile.accent);
  const [avatar, setAvatar] = useState<{ file: File | null; remove: boolean }>({
    file: null,
    remove: false,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function pickAccent(value: string) {
    setAccent(value);
    document.documentElement.style.setProperty("--primary", value);
  }

  function cancel() {
    document.documentElement.style.setProperty("--primary", profile.accent);
    router.back();
  }

  async function onSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSaving(true);

    try {
      const formData = new FormData();
      formData.append("firstname", firstname);
      formData.append("lastname", lastname);
      formData.append("bio", bio);
      formData.append("accent", accent);
      if (avatar.file) formData.append("avatar", avatar.file);
      else if (avatar.remove) formData.append("removeAvatar", "true");

      const res = await fetch("/api/profile", {
        method: "PATCH",
        credentials: "include",
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setError(
          data?.errors?.[0]?.message ??
            data?.message ??
            "Could not save your changes",
        );
        return;
      }

      router.push(`/profile/${profile.username}`);
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto max-w-200 px-4 py-4">
      <h1 className="mb-1 text-3xl">Edit profile</h1>
      <p className="mb-5 text-muted-foreground">
        Changes show up for everyone who follows you.
      </p>

      <form onSubmit={onSubmit} className="flex flex-col gap-4">
        <section className="overflow-hidden rounded-lg border border-border bg-card">
          <div className="relative h-36 overflow-hidden bg-primary">
            <div className="absolute -top-10 right-12 size-44 rounded-full bg-pink" />
            <div className="absolute -bottom-11 right-48 h-24 w-52 rounded-full bg-lime" />
          </div>

          <div className="px-6 pb-6">
            <div className="-mt-12 mb-6">
              <AvatarPicker
                user={{
                  firstname,
                  lastname,
                  color: profile.color,
                  avatar: profile.avatar,
                }}
                onChange={setAvatar}
              />
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex justify-between gap-4">
                <div className="flex-1">
                  <label
                    htmlFor="firstname"
                    className="mb-1.5 block text-sm font-bold text-muted-foreground"
                  >
                    First Name
                  </label>
                  <input
                    id="firstname"
                    value={firstname}
                    onChange={(e) => setFirstName(e.target.value)}
                    maxLength={30}
                    className={inputClass}
                  />
                </div>
                <div className="flex-1">
                  <label
                    htmlFor="lastname"
                    className="mb-1.5 block text-sm font-bold text-muted-foreground"
                  >
                    Last Name
                  </label>
                  <input
                    id="lastname"
                    value={lastname}
                    onChange={(e) => setLastName(e.target.value)}
                    maxLength={30}
                    className={inputClass}
                  />
                </div>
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
                    value={profile.username}
                    readOnly
                    disabled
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
