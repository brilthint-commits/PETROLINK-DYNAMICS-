'use client';

import { useState, useCallback, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { createSupabaseBrowserClient } from '@/lib/supabase/client';
import type { ListingWithSeller } from '@/types/database';
import type { RealtimePostgresInsertPayload } from '@supabase/supabase-js';
import { FilterBar } from './FilterBar';
import { ListingGrid } from './ListingGrid';
import { EmptyState } from './EmptyState';

interface MarketplaceClientProps {
  initialListings: ListingWithSeller[];
  initialCursor: string | null;
  initialHasMore: boolean;
  categories: string[];
  districts: string[];
}

export function MarketplaceClient({
  initialListings,
  initialCursor,
  initialHasMore,
  categories,
  districts,
}: MarketplaceClientProps) {
  const router = useRouter();
  const [listings, setListings] = useState<ListingWithSeller[]>(initialListings);
  const [cursor, setCursor] = useState<string | null>(initialCursor);
  const [hasMore, setHasMore] = useState(initialHasMore);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  // Filter state
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Realtime subscription for new listing inserts
  useEffect(() => {
    const supabase = createSupabaseBrowserClient();

    const channel = supabase
      .channel('listings-realtime')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'listings',
          filter: 'type=eq.PRODUCE',
        },
        (payload: RealtimePostgresInsertPayload<Record<string, unknown>>) => {
          const newListing = payload.new;
          if (newListing && typeof newListing === 'object' && 'id' in newListing) {
            router.refresh();
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [router]);

  // Client-side filtering (in-memory for <200 items)
  const filteredListings = useMemo(() => {
    let result = listings;

    if (selectedCategory) {
      result = result.filter((l) => l.category === selectedCategory);
    }

    if (selectedDistrict) {
      result = result.filter((l) => l.district === selectedDistrict);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(
        (l) =>
          l.title.toLowerCase().includes(query) ||
          (l.description?.toLowerCase().includes(query) ?? false)
      );
    }

    return result;
  }, [listings, selectedCategory, selectedDistrict, searchQuery]);

  // Load more (cursor-based pagination)
  const loadMore = useCallback(async () => {
    if (!hasMore || isLoadingMore || !cursor) return;

    setIsLoadingMore(true);
    try {
      const supabase = createSupabaseBrowserClient();

      const { data, error } = await supabase
        .from('listings')
        .select('*, profiles!listings_seller_id_fkey(full_name, district, avatar_url)')
        .eq('is_active', true)
        .eq('type', 'PRODUCE')
        .order('is_featured', { ascending: false })
        .order('created_at', { ascending: false })
        .lt('id', cursor)
        .limit(13);

      if (error) throw error;

      const typedData = (data ?? []) as unknown as ListingWithSeller[];
      const moreAvailable = typedData.length > 12;
      const newItems = typedData.slice(0, 12);

      setListings((prev) => [...prev, ...newItems]);
      setHasMore(moreAvailable);
      setCursor(
        moreAvailable && newItems.length > 0
          ? newItems[newItems.length - 1].id
          : null
      );
    } catch (err) {
      console.error('Failed to load more listings:', err);
    } finally {
      setIsLoadingMore(false);
    }
  }, [hasMore, isLoadingMore, cursor]);

  const clearFilters = useCallback(() => {
    setSelectedCategory(null);
    setSelectedDistrict(null);
    setSearchQuery('');
  }, []);

  const hasActiveFilters =
    selectedCategory !== null ||
    selectedDistrict !== null ||
    searchQuery.trim().length > 0;

  return (
    <div>
      <FilterBar
        categories={categories}
        districts={districts}
        selectedCategory={selectedCategory}
        selectedDistrict={selectedDistrict}
        searchQuery={searchQuery}
        onCategoryChange={setSelectedCategory}
        onDistrictChange={setSelectedDistrict}
        onSearchChange={setSearchQuery}
        onClearFilters={clearFilters}
        hasActiveFilters={hasActiveFilters}
        resultCount={filteredListings.length}
      />

      {filteredListings.length === 0 ? (
        <EmptyState
          hasActiveFilters={hasActiveFilters}
          onClearFilters={clearFilters}
        />
      ) : (
        <ListingGrid
          listings={filteredListings}
          hasMore={hasMore && !hasActiveFilters}
          isLoadingMore={isLoadingMore}
          onLoadMore={loadMore}
        />
      )}
    </div>
  );
}
