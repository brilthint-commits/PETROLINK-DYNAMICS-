'use client';

import { motion, useReducedMotion } from 'framer-motion';

interface EmptyStateProps {
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}

export function EmptyState({ hasActiveFilters, onClearFilters }: EmptyStateProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center justify-center py-20 text-center"
    >
      <svg
        className="mb-6u h-16 w-16 text-agrilt-text-tertiary"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={0.75}
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m6 4.125l2.25 2.25m0 0l2.25 2.25M12 13.875l2.25-2.25M12 13.875l-2.25 2.25M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z"
        />
      </svg>

      <h3 className="mb-2u text-base font-medium text-agrilt-text-primary">
        {hasActiveFilters ? 'No matching listings' : 'No listings yet'}
      </h3>

      <p className="mb-6u max-w-sm text-sm text-agrilt-text-secondary leading-body">
        {hasActiveFilters
          ? 'Try adjusting your search or filters to find what you\u2019re looking for.'
          : 'Fresh produce listings will appear here as farmers publish them.'}
      </p>

      {hasActiveFilters && (
        <button
          onClick={onClearFilters}
          className="filter-pill hover:border-agrilt-border-emphasis transition-colors"
        >
          Clear all filters
        </button>
      )}
    </motion.div>
  );
}
