import ExploreClient from "@/components/explore/ExploreClient";
import WhoToFollow from "@/components/home/WhoToFollow";
import {
  getPopularPeople,
  getTrendingPosts,
  getTrendingTags,
} from "@/lib/explore";

export default async function ExplorePage() {
  const [page, tags, people] = await Promise.all([
    getTrendingPosts(),
    getTrendingTags(),
    getPopularPeople(),
  ]);

  const suggestions = people
    .filter((p) => p.status === "none" && p.followsYou !== "requested")
    .slice(0, 3);

  return (
    <div className="mx-auto flex max-w-300 gap-6 px-4 py-4">
      <div className="min-w-0 flex-1">
        <ExploreClient initialPosts={page.posts} tags={tags} />
      </div>

      <aside className="hidden w-75 shrink-0 lg:block">
        <div className="sticky top-4">
          <WhoToFollow
            key={suggestions.map((p) => p.id).join(",")}
            initial={suggestions}
          />
        </div>
      </aside>
    </div>
  );
}
