import CreatePost from "@/components/home/CreatePost";
import FollowRequest from "@/components/home/FollowRequest";
import HomeFeed from "@/components/home/HomeFeed";
import WhoToFollow from "@/components/home/WhoToFollow";
import { getUser } from "@/lib/auth";
import { getFollowRequests, getPeople } from "@/lib/people";
import { getFeed } from "@/lib/posts";
import { redirect } from "next/navigation";

export default async function Home() {
  const [feed, user, requests, suggestions] = await Promise.all([
    getFeed(),
    getUser(),
    getFollowRequests(),
    getPeople(),
  ]);

  if (!user) redirect("/login");

  return (
    <div className="flex gap-10 mx-auto max-w-300 py-4 px-4">
      <section className="flex-1 min-w-0 space-y-4">
        <h1 className="text-3xl mb-2">Home</h1>
        <CreatePost user={user} />

        <HomeFeed key={feed.posts[0]?.id} initial={feed} />
      </section>

      <aside className="hidden lg:flex flex-col gap-4 shrink-0">
        <FollowRequest initial={requests} />
        <WhoToFollow initial={suggestions} />
      </aside>
    </div>
  );
}
