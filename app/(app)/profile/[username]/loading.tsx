import Skeleton from "@/components/ui/Skeleton";
import { PostCardSkeleton } from "@/components/ui/skeletons";

export default function Loading() {
  return (
    <div
      role="status"
      aria-busy="true"
      className="mx-auto flex max-w-200 flex-col gap-5 px-4 py-4"
    >
      <span className="sr-only">Loading profile</span>

      <div className="overflow-hidden rounded-lg border border-border bg-card">
        <Skeleton className="h-40 rounded-none md:h-48" />
        <div className="px-6 pb-6">
          <div className="-mt-14 flex items-end gap-4">
            <Skeleton className="size-28 shrink-0 rounded-full border-4 border-card" />
            <div className="flex flex-1 flex-col gap-2 pb-1">
              <Skeleton className="h-6 w-40" />
              <Skeleton className="h-4 w-24" />
            </div>
            <Skeleton className="h-10 w-28 rounded-full" />
          </div>
          <Skeleton className="mt-4 h-4 w-3/4" />
          <Skeleton className="mt-4 h-4 w-56" />
        </div>
      </div>

      <div className="flex gap-4">
        <Skeleton className="h-9 w-20 rounded-full" />
        <Skeleton className="h-9 w-20 rounded-full" />
        <Skeleton className="h-9 w-20 rounded-full" />
      </div>

      <PostCardSkeleton />
      <PostCardSkeleton />
    </div>
  );
}
