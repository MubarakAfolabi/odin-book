import ProfilePosts from "@/components/profile/ProfilePosts";
import { authors, posts } from "@/data/post";

const bio = "CS student at UNILAG. Building with Node.js and Prisma.";

export default function ProfilePage() {
  const user = authors.idris;
  const postCount = posts.filter((p) => p.author.id === user.id).length;

  return (
    <div className="mx-auto flex max-w-200 flex-col gap-5 px-4 py-4">
      <section className="overflow-hidden rounded-lg border border-border bg-card">
        <div className="relative h-40 overflow-hidden bg-primary md:h-48">
          <div className="absolute -top-10 right-12 size-44 rounded-full bg-pink" />
          <div className="absolute -bottom-12 right-48 h-28 w-56 rounded-full bg-lime" />
        </div>

        <div className="px-6 pb-6">
          <div className="-mt-14 flex flex-wrap items-end gap-4">
            <div className="flex size-28 shrink-0 items-center justify-center rounded-full border-4 border-card bg-lime text-4xl font-bold text-background">
              {user.initials}
            </div>

            <div className="min-w-36 flex-1 pb-1">
              <h1 className="text-2xl">{user.name}</h1>
              <p className="text-sm text-muted-foreground">@{user.username}</p>
            </div>

            <button
              type="button"
              className="h-10 cursor-pointer rounded-full bg-muted px-4 text-sm font-bold"
            >
              Edit profile
            </button>
          </div>

          <p className="my-4">{bio}</p>

          <p className="text-sm text-muted-foreground">
            <b className="text-foreground">{postCount}</b> posts &#183;{" "}
            <b className="text-foreground">2</b> followers &#183;{" "}
            <b className="text-foreground">1</b> following
          </p>
        </div>
      </section>

      <ProfilePosts posts={posts} userId={user.id} />
    </div>
  );
}
