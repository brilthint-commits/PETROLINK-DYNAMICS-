export function ListingCardSkeleton() {
  return (
    <div className="flex flex-col bg-agrilt-bg-surface border border-agrilt-border-subtle animate-pulse">
      {/* Image placeholder */}
      <div className="relative h-[200px] w-full overflow-hidden bg-agrilt-bg-elevated">
        <div className="absolute inset-0 shimmer-bg animate-shimmer" />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5u">
        {/* Category pill skeleton */}
        <div className="mb-3u">
          <div className="h-4 w-16 rounded-full bg-agrilt-bg-elevated" />
        </div>

        {/* Title skeleton */}
        <div className="mb-2u space-y-1.5">
          <div className="h-3.5 w-full rounded bg-agrilt-bg-elevated" />
          <div className="h-3.5 w-2/3 rounded bg-agrilt-bg-elevated" />
        </div>

        {/* Price skeleton */}
        <div className="mb-3u">
          <div className="h-5 w-24 rounded bg-agrilt-bg-elevated" />
        </div>

        {/* Seller row skeleton */}
        <div className="mt-auto flex items-center justify-between">
          <div className="flex items-center gap-2u">
            <div className="h-3 w-20 rounded bg-agrilt-bg-elevated" />
            <div className="h-3 w-14 rounded bg-agrilt-bg-elevated" />
          </div>
          <div className="h-3 w-6 rounded bg-agrilt-bg-elevated" />
        </div>
      </div>
    </div>
  );
}
