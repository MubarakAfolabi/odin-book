import CreatePost from "@/components/home/CreatePost";
import PostCard from "@/components/home/PostCard";
import NavBar from "@/components/layout/NavBar";
import { posts } from "@/data/post";

export default function Home() {
  return (
    <div>
      <main className="flex flex-col gap-4 py-6 px-4 mb-20">
        <h1 className="text-3xl mb-2">Home</h1>
        <CreatePost />

        <section className="space-y-4">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </section>
      </main>
      <NavBar />
    </div>
  );
}
