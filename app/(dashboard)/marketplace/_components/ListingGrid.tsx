'use client';

import { useRef, useCallback } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import type { ListingWithSeller } from '@/types/database';
import { ListingCard } from './ListingCard';
import { ListingCardSkeleton } from './ListingCardSkeleton';

interface ListingGridProps {
  listings: ListingWithSeller[];
  hasMore: boolean;
  isLoadingMore: boolean;
  onLoadMore: () => void;
}

const VIRTUALIZATION_THRESHOLD = 100;

function StandardGrid({
  listings,
  hasMore,
  isLoadingMore,
  onLoadMore,
}: ListingGridProps) {
  const observerRef = useRef<IntersectionObserver | null>(null);

  const lastCardRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (isLoadingMore) return;
      if (observerRef.current) observerRef.current.disconnect();

      observerRef.current = new IntersectionObserver((entries) => {
        if (entries[0]?.isIntersecting && hasMore) {
          onLoadMore();
        }
      });

      if (node) observerRef.current.observe(node);
    },
    [isLoadingMore, hasMore, onLoadMore]
  );

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-agrilt-border-subtle">
        {listings.map((listing, index) => (
          <div
            key={listing.id}
            ref={index === listings.length - 1 ? lastCardRef : undefined}
          >
            <ListingCard listing={listing} index={index} />
          </div>
        ))}

        {isLoadingMore &&
          Array.from({ length: 4 }).map((_, i) => (
            <ListingCardSkeleton key={`skeleton-${i}`} />
          ))}
      </div>

      {hasMore && !isLoadingMore && (
        <div className="mt-6u flex justify-center">
          <button
            onClick={onLoadMore}
            className="filter-pill hover:border-agrilt-border-emphasis transition-colors"
          >
            Load more
          </button>
        </div>
      )}
    </div>
  );
}

function VirtualizedGrid({
  listings,
  hasMore,
  isLoadingMore,
  onLoadMore,
}: ListingGridProps) {
  const parentRef = useRef<HTMLDivElement>(null);

  const getColumnCount = useCallback(() => {
    if (typeof window === 'undefined') return 4;
    const width = window.innerWidth;
    if (width < 640) return 1;
    if (width < 1024) return 2;
    if (width < 1280) return 3;
    return 4;
  }, []);

  const columnCount = getColumnCount();
  const rowCount = Math.ceil(listings.length / columnCount);

  const rowVirtualizer = useVirtualizer({
    count: rowCount + (hasMore ? 1 : 0),
    getScrollElement: () => parentRef.current,
    estimateSize: () => 360,
    overscan: 3,
  });

  return (
    <div
      ref={parentRef}
      className="h-[calc(100vh-200px)] overflow-auto"
    >
      <div
        className="relative w-full"
        style={{ height: `${rowVirtualizer.getTotalSize()}px` }}
      >
        {rowVirtualizer.getVirtualItems().map((virtualRow) => {
          const isLoaderRow = virtualRow.index >= rowCount;

          if (isLoaderRow) {
            return (
              <div
                key="loader"
                className="absolute left-0 w-full"
                style={{
                  top: `${virtualRow.start}px`,
                  height: `${virtualRow.size}px`,
                }}
              >
                <div className="flex justify-center items-center h-full">
                  {isLoadingMore ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px w-full bg-agrilt-border-subtle">
                      {Array.from({ length: columnCount }).map((_, i) => (
                        <ListingCardSkeleton key={`vskel-${i}`} />
                      ))}
                    </div>
                  ) : (
                    <button
                      onClick={onLoadMore}
                      className="filter-pill hover:border-agrilt-border-emphasis transition-colors"
                    >
                      Load more
                    </button>
                  )}
                </div>
              </div>
            );
          }

          const startIndex = virtualRow.index * columnCount;
          const rowListings = listings.slice(
            startIndex,
            startIndex + columnCount
          );

          return (
            <div
              key={virtualRow.index}
              className="absolute left-0 w-full"
              style={{
                top: `${virtualRow.start}px`,
                height: `${virtualRow.size}px`,
              }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-agrilt-border-subtle h-full">
                {rowListings.map((listing, colIndex) => (
                  <ListingCard
                    key={listing.id}
                    listing={listing}
                    index={startIndex + colIndex}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ListingGrid(props: ListingGridProps) {
  const useVirtualization = props.listings.length > VIRTUALIZATION_THRESHOLD;

  if (useVirtualization) {
    return <VirtualizedGrid {...props} />;
  }

  return <StandardGrid {...props} />;
}
