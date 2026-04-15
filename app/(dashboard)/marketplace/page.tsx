import type { Metadata } from 'next';
import { Suspense } from 'react';
import { getListings } from '@/lib/queries/listings';
import { MarketplaceClient } from './_components/MarketplaceClient';
import { ListingCardSkeleton } from './_components/ListingCardSkeleton';

export const metadata: Metadata = {
  title: 'Marketplace — AGRILT',
  description:
    'Browse fresh produce from verified farmers across Uganda. Premium marketplace for agricultural products.',
};

function MarketplaceSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-agrilt-border-subtle">
      {Array.from({ length: 12 }).map((_, i) => (
        <ListingCardSkeleton key={i} />
      ))}
    </div>
  );
}

async function MarketplaceData() {
  const { data: listings, nextCursor, hasMore } = await getListings({
    type: 'PRODUCE',
    limit: 12,
  });

  const categories = Array.from(
    new Set(listings.map((l) => l.category).filter(Boolean))
  ).sort();

  const districts = Array.from(
    new Set(
      listings
        .map((l) => l.district)
        .filter((d): d is string => d !== null)
    )
  ).sort();

  return (
    <MarketplaceClient
      initialListings={listings}
      initialCursor={nextCursor}
      initialHasMore={hasMore}
      categories={categories}
      districts={districts}
    />
  );
}

export default function MarketplacePage() {
  return (
    <main className="min-h-screen bg-agrilt-bg-primary">
      <div className="mx-auto max-w-content px-5u py-6u">
        {/* Page Header */}
        <header className="mb-6u">
          <h1 className="text-2xl font-bold tracking-display text-agrilt-text-primary sm:text-3xl">
            Marketplace
          </h1>
          <p className="mt-2u text-sm text-agrilt-text-secondary leading-body">
            Fresh produce from verified farmers across Uganda
          </p>
        </header>

        {/* Content */}
        <Suspense fallback={<MarketplaceSkeleton />}>
          <MarketplaceData />
        </Suspense>
      </div>
    </main>
  );
}
