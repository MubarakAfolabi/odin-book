"use client";

import { useRef, useState } from "react";
import { Camera } from "lucide-react";
import Avatar from "@/components/ui/Avatar";

type User = {
  firstname: string;
  lastname: string;
  color: string;
  avatar?: string | null;
};

export default function AvatarPicker({
  user,
  onChange,
}: {
  user: User;
  onChange: (value: { file: File | null; remove: boolean }) => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [removed, setRemoved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const current = removed ? null : (preview ?? user.avatar ?? null);

  function pick(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please choose an image.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("Image must be 5 MB or smaller.");
      return;
    }

    setError(null);
    if (preview) URL.revokeObjectURL(preview);
    setPreview(URL.createObjectURL(file));
    setRemoved(false);
    onChange({ file, remove: false });
  }

  function remove() {
    if (preview) URL.revokeObjectURL(preview);
    setPreview(null);
    setRemoved(true);
    setError(null);
    onChange({ file: null, remove: true });
  }

  return (
    <div className="flex flex-wrap items-end gap-4">
      <div className="relative">
        <Avatar
          user={{ ...user, avatar: current }}
          className="size-26 border-4 border-card text-3xl"
        />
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
          onChange={pick}
          className="hidden"
        />
      </div>

      <div className="pb-1.5">
        <p className="font-bold">Profile photo</p>
        <p className="text-sm text-muted-foreground">JPG or PNG, up to 5 MB</p>
        {error && (
          <p role="alert" className="text-sm font-bold text-accent">
            {error}
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={remove}
        disabled={!current}
        className="ml-auto h-10 cursor-pointer rounded-full bg-muted px-4 text-sm font-bold text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
      >
        Remove photo
      </button>
    </div>
  );
}
