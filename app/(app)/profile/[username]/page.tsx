import ProfilePosts from "@/components/profile/ProfilePosts";
import MessageButton from "@/components/ui/MessageButton";
import { getUser } from "@/lib/auth";
import { getLikedPosts, getSavedPosts, getUserPosts } from "@/lib/posts";
import { getUserProfile } from "@/lib/userProfile";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const user = await getUser();
  const userProfile = await getUserProfile(username);
  if (!userProfile) notFound();

  const [userPosts, savedPosts, likedPosts] = await Promise.all([
    getUserPosts(username),
    getSavedPosts(),
    getLikedPosts(),
  ]);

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
              {userProfile?.firstname.charAt(0)}
              {userProfile?.lastname.charAt(0)}
            </div>

            <div className="min-w-36 flex-1 pb-1">
              <h1 className="text-2xl">
                {userProfile?.firstname} {userProfile?.lastname}
              </h1>
              <p className="text-sm text-muted-foreground">
                @{userProfile?.username}
              </p>
            </div>

            {user?.id === userProfile?.id ? (
              <Link
                href={`/profile/${username}/edit`}
                className="flex items-center justify-center h-10 cursor-pointer rounded-full bg-muted px-4 text-sm font-bold"
              >
                Edit profile
              </Link>
            ) : (
              <MessageButton userId={userProfile?.id} />
            )}
          </div>

          <p className="my-4">{userProfile?.bio}</p>

          <p className="text-sm text-muted-foreground">
            <b className="text-foreground">{userProfile?._count.posts}</b> posts
            &#183;{" "}
            <b className="text-foreground">{userProfile?._count.followers}</b>{" "}
            followers &#183;{" "}
            <b className="text-foreground">{userProfile?._count.following}</b>{" "}
            following
          </p>
        </div>
      </section>

      <ProfilePosts
        userPosts={userPosts.posts}
        savedPosts={savedPosts.posts}
        likedPosts={likedPosts.posts}
      />
    </div>
  );
}
