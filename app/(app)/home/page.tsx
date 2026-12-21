import CreatePost from "@/components/home/CreatePost";
import FollowRequest from "@/components/home/FollowRequest";
import WhoToFollow from "@/components/home/WhoToFollow";
import PostCard from "@/components/ui/PostCard";
import { getFollowRequests, getPeople } from "@/lib/people";
import { getFeed } from "@/lib/posts";

export default async function Home() {
  const feed = await getFeed();

  const [requests, suggestions] = await Promise.all([
    getFollowRequests(),
    getPeople(),
  ]);

  return (
    <div className="flex gap-10 mx-auto max-w-300 py-4 px-4">
      <section className="flex-1 min-w-0 space-y-4">
        <h1 className="text-3xl mb-2">Home</h1>
        <CreatePost />

        <div className="space-y-4">
          {feed.posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      <aside className="hidden lg:flex flex-col gap-4 shrink-0">
        <FollowRequest initial={requests} />
        <WhoToFollow initial={suggestions} />
      </aside>
    </div>
  );
}
