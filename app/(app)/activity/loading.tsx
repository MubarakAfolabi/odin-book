import Skeleton from "@/components/ui/Skeleton";
import { RowSkeleton } from "@/components/ui/skeletons";

export default function Loading() {
  return (
    <div
      role="status"
      aria-busy="true"
      className="mx-auto flex max-w-300 flex-col gap-4 px-4 py-4"
    >
      <span className="sr-only">Loading activity</span>

      <Skeleton className="mb-2 h-9 w-40" />

      <div className="flex gap-4">
        {[0, 1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-9 w-24 rounded-full" />
        ))}
      </div>

      <Skeleton className="h-4 w-12" />
      <div className="overflow-hidden rounded-lg border border-border bg-card">
        {[0, 1, 2, 3].map((i) => (
          <RowSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}
