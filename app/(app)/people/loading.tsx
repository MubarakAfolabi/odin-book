import Skeleton from "@/components/ui/Skeleton";
import { PersonCardSkeleton } from "@/components/ui/skeletons";

export default function Loading() {
  return (
    <div
      role="status"
      aria-busy="true"
      className="mx-auto flex max-w-300 flex-col gap-4 px-4 py-4"
    >
      <span className="sr-only">Loading people</span>

      <div className="flex flex-col gap-2">
        <Skeleton className="h-9 w-40" />
        <Skeleton className="h-4 w-64" />
      </div>

      <div className="flex gap-4">
        <Skeleton className="h-9 w-16 rounded-full" />
        <Skeleton className="h-9 w-24 rounded-full" />
        <Skeleton className="h-9 w-24 rounded-full" />
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(14rem,1fr))] gap-5">
        {Array.from({ length: 6 }, (_, i) => (
          <PersonCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}
