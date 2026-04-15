'use client';

import { useCallback, useRef } from 'react';

interface FilterBarProps {
  categories: string[];
  districts: string[];
  selectedCategory: string | null;
  selectedDistrict: string | null;
  searchQuery: string;
  onCategoryChange: (category: string | null) => void;
  onDistrictChange: (district: string | null) => void;
  onSearchChange: (query: string) => void;
  onClearFilters: () => void;
  hasActiveFilters: boolean;
  resultCount: number;
}

export function FilterBar({
  categories,
  districts,
  selectedCategory,
  selectedDistrict,
  searchQuery,
  onCategoryChange,
  onDistrictChange,
  onSearchChange,
  onClearFilters,
  hasActiveFilters,
  resultCount,
}: FilterBarProps) {
  const searchInputRef = useRef<HTMLInputElement>(null);

  const handleCategoryClick = useCallback(
    (category: string) => {
      onCategoryChange(selectedCategory === category ? null : category);
    },
    [selectedCategory, onCategoryChange]
  );

  const handleDistrictClick = useCallback(
    (district: string) => {
      onDistrictChange(selectedDistrict === district ? null : district);
    },
    [selectedDistrict, onDistrictChange]
  );

  return (
    <div className="sticky top-0 z-20 -mx-5u mb-6u px-5u py-4u backdrop-blur-surface border-b border-agrilt-border-subtle">
      {/* Search */}
      <div className="relative mb-4u">
        <svg
          className="absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-agrilt-text-tertiary"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
          />
        </svg>
        <input
          ref={searchInputRef}
          type="text"
          placeholder="Search produce..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full bg-transparent py-2u pl-6 pr-3u text-sm text-agrilt-text-primary placeholder:text-agrilt-text-tertiary border-b border-agrilt-border-default focus:border-agrilt-accent-green focus:outline-none transition-colors duration-150"
          aria-label="Search produce"
        />
        {searchQuery && (
          <button
            onClick={() => {
              onSearchChange('');
              searchInputRef.current?.focus();
            }}
            className="absolute right-0 top-1/2 -translate-y-1/2 p-1 text-agrilt-text-tertiary hover:text-agrilt-text-secondary transition-colors"
            aria-label="Clear search"
          >
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Filter pills — horizontal scroll on mobile */}
      <div className="flex items-center gap-2u overflow-x-auto pb-1 scrollbar-none -mb-1">
        {/* Category pills */}
        {categories.map((category) => (
          <button
            key={`cat-${category}`}
            onClick={() => handleCategoryClick(category)}
            className={`filter-pill whitespace-nowrap shrink-0 ${
              selectedCategory === category ? 'filter-pill-active' : ''
            }`}
            aria-pressed={selectedCategory === category}
          >
            {category}
          </button>
        ))}

        {/* Divider */}
        {categories.length > 0 && districts.length > 0 && (
          <div className="h-4 w-px bg-agrilt-border-default shrink-0" aria-hidden="true" />
        )}

        {/* District pills */}
        {districts.map((district) => (
          <button
            key={`dist-${district}`}
            onClick={() => handleDistrictClick(district)}
            className={`filter-pill whitespace-nowrap shrink-0 ${
              selectedDistrict === district ? 'filter-pill-active' : ''
            }`}
            aria-pressed={selectedDistrict === district}
          >
            {district}
          </button>
        ))}

        {/* Clear all + count */}
        {hasActiveFilters && (
          <>
            <div className="h-4 w-px bg-agrilt-border-default shrink-0" aria-hidden="true" />
            <button
              onClick={onClearFilters}
              className="filter-pill whitespace-nowrap shrink-0 text-agrilt-accent-red border-agrilt-accent-red/20 hover:bg-agrilt-accent-red/10 transition-colors"
            >
              Clear all
            </button>
            <span className="text-xs text-agrilt-text-tertiary whitespace-nowrap shrink-0">
              {resultCount} result{resultCount !== 1 ? 's' : ''}
            </span>
          </>
        )}
      </div>
    </div>
  );
}
