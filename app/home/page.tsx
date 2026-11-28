import CreatePost from "@/components/home/CreatePost";
import NavBar from "@/components/layout/NavBar";

export default function Home() {
  return (
    <div>
      <main className="flex flex-col gap-4 py-6 px-4">
        <h1 className="text-3xl mb-2">Home</h1>

        <CreatePost />
      </main>
      <NavBar />
    </div>
  );
}
