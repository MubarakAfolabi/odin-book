import Skeleton from "@/components/ui/Skeleton";
import { PostCardSkeleton, SideCardSkeleton } from "@/components/ui/skeletons";

export default function Loading() {
  return (
    <div
      role="status"
      aria-busy="true"
      className="mx-auto flex max-w-300 gap-6 px-4 py-4"
    >
      <span className="sr-only">Loading your feed</span>

      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <div className="flex items-center gap-3 rounded-lg border border-border bg-card px-5 py-4">
          <Skeleton className="size-11 shrink-0 rounded-full" />
          <Skeleton className="h-11 flex-1 rounded-full" />
          <Skeleton className="h-10 w-16 rounded-full" />
        </div>
        <PostCardSkeleton />
        <PostCardSkeleton />
      </div>

      <aside className="hidden w-75 shrink-0 flex-col gap-4 lg:flex">
        <SideCardSkeleton />
        <SideCardSkeleton />
      </aside>
    </div>
  );
}
