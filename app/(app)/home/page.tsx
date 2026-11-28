import CreatePost from "@/components/home/CreatePost";
import PostCard from "@/components/home/PostCard";
import { posts } from "@/data/post";

export default function Home() {
  return (
    <div className="mx-auto max-w-300 h-dvh overflow-hidden">
      <main className="h-full min-w-0 overflow-y-auto flex flex-col gap-4 py-4 px-4 mb-20">
        <h1 className="text-3xl mb-2">Home</h1>
        <CreatePost />

        <section className="space-y-4">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </section>
      </main>
    </div>
  );
}
