import Skeleton from "./Skeleton";

export function PostCardSkeleton() {
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-border bg-card px-5 py-4">
      <div className="flex items-center gap-3">
        <Skeleton className="size-11 rounded-full" />
        <div className="flex flex-col gap-2">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-3 w-20" />
        </div>
      </div>
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-4/5" />
      <Skeleton className="h-3 w-40" />
      <hr className="border-border" />
      <div className="flex justify-between px-4">
        <Skeleton className="h-6 w-16" />
        <Skeleton className="h-6 w-20" />
        <Skeleton className="h-6 w-8" />
      </div>
    </div>
  );
}

export function PersonCardSkeleton() {
  return (
    <div className="flex flex-col items-center gap-2 rounded-lg border border-border bg-card p-6">
      <Skeleton className="mb-1 size-20 rounded-full" />
      <Skeleton className="h-5 w-32" />
      <Skeleton className="mb-2 h-4 w-20" />
      <Skeleton className="h-10 w-full rounded-full" />
    </div>
  );
}

export function RowSkeleton() {
  return (
    <div className="flex items-center gap-4 px-5 py-4">
      <Skeleton className="size-12 shrink-0 rounded-full" />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton className="h-4 w-3/5" />
        <Skeleton className="h-3 w-2/5" />
      </div>
    </div>
  );
}

export function SideCardSkeleton() {
  return (
    <div className="flex flex-col gap-4 rounded-lg border border-border bg-card px-5 py-4">
      <Skeleton className="h-5 w-32" />
      {[0, 1, 2].map((i) => (
        <div key={i} className="flex items-center gap-4">
          <Skeleton className="size-11 shrink-0 rounded-full" />
          <Skeleton className="h-4 flex-1" />
          <Skeleton className="h-8 w-16 rounded-full" />
        </div>
      ))}
    </div>
  );
}
