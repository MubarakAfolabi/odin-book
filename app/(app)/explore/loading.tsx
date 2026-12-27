import Skeleton from "@/components/ui/Skeleton";
import { PostCardSkeleton, SideCardSkeleton } from "@/components/ui/skeletons";

export default function Loading() {
  return (
    <div
      role="status"
      aria-busy="true"
      className="mx-auto flex max-w-300 gap-6 px-4 py-4"
    >
      <span className="sr-only">Loading explore</span>

      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <Skeleton className="h-9 w-40" />
        <Skeleton className="h-13 rounded-full" />
        <div className="flex gap-4">
          <Skeleton className="h-9 w-24 rounded-full" />
          <Skeleton className="h-9 w-20 rounded-full" />
          <Skeleton className="h-9 w-20 rounded-full" />
        </div>
        <PostCardSkeleton />
        <PostCardSkeleton />
      </div>

      <aside className="hidden w-75 shrink-0 lg:block">
        <SideCardSkeleton />
      </aside>
    </div>
  );
}
