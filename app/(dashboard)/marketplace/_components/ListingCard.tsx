'use client';

import React, { useMemo } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion, useReducedMotion } from 'framer-motion';
import type { ListingWithSeller } from '@/types/database';

interface ListingCardProps {
  listing: ListingWithSeller;
  index: number;
}

function formatPrice(price: number, currency: string): string {
  return new Intl.NumberFormat('en-UG', {
    style: 'decimal',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price) + ` ${currency}`;
}

function getStockColor(stock: number): string {
  if (stock <= 3) return 'bg-agrilt-accent-red';
  if (stock <= 10) return 'bg-agrilt-accent-amber';
  return 'bg-agrilt-accent-green';
}

function getExpiryDays(expiryDate: string | null): number | null {
  if (!expiryDate) return null;
  const now = new Date();
  const expiry = new Date(expiryDate);
  const diff = expiry.getTime() - now.getTime();
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
  return days > 0 ? days : null;
}

function ListingCardInner({ listing, index }: ListingCardProps) {
  const router = useRouter();
  const shouldReduceMotion = useReducedMotion();

  const expiryDays = useMemo(
    () => getExpiryDays(listing.expiry_date),
    [listing.expiry_date]
  );

  const showExpiryBadge = expiryDays !== null && expiryDays <= 5;
  const imageUrl = listing.images.length > 0 ? listing.images[0] : null;

  const handleMouseEnter = () => {
    router.prefetch(`/marketplace/${listing.id}`);
  };

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.25,
        delay: shouldReduceMotion ? 0 : index * 0.04,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={shouldReduceMotion ? undefined : { scale: 1.005 }}
      onMouseEnter={handleMouseEnter}
      className="group relative flex flex-col bg-agrilt-bg-surface border border-agrilt-border-default transition-colors duration-150 hover:border-agrilt-border-emphasis hover:bg-[#131714] cursor-pointer"
      role="link"
      tabIndex={0}
      aria-label={`${listing.title} — ${formatPrice(listing.price, listing.currency)} per ${listing.price_unit}`}
      onClick={() => router.push(`/marketplace/${listing.id}`)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          router.push(`/marketplace/${listing.id}`);
        }
      }}
    >
      {/* Image Area */}
      <div className="relative h-[200px] w-full overflow-hidden bg-agrilt-bg-elevated">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={listing.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <svg
              className="h-10 w-10 text-agrilt-text-tertiary"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1}
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0 0 22.5 18.75V5.25A2.25 2.25 0 0 0 20.25 3H3.75A2.25 2.25 0 0 0 1.5 5.25v13.5A2.25 2.25 0 0 0 3.75 21Z"
              />
            </svg>
          </div>
        )}

        {/* Dark overlay gradient at bottom */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-agrilt-bg-surface/80 to-transparent" />

        {/* Featured badge */}
        {listing.is_featured && (
          <div className="absolute left-3 top-3 rounded-full bg-gradient-brand px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-black">
            Featured
          </div>
        )}

        {/* Expiry badge */}
        {showExpiryBadge && (
          <div className="absolute right-3 top-3 rounded-full bg-agrilt-accent-amber/15 px-2.5 py-0.5 text-[10px] font-medium text-agrilt-accent-amber">
            Exp. in {expiryDays}d
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5u">
        {/* Category pill */}
        <div className="mb-3u">
          <span className="inline-block rounded-full bg-agrilt-accent-green/10 px-2.5 py-0.5 text-label text-agrilt-accent-green">
            {listing.category}
          </span>
        </div>

        {/* Title */}
        <h3 className="mb-2u text-sm font-medium text-agrilt-text-primary line-clamp-2 leading-snug">
          {listing.title}
        </h3>

        {/* Price */}
        <div className="mb-3u font-mono text-lg text-agrilt-text-primary">
          {formatPrice(listing.price, listing.currency)}
          <span className="ml-1 text-xs text-agrilt-text-tertiary font-sans">
            /{listing.price_unit}
          </span>
        </div>

        {/* Seller + District */}
        <div className="mt-auto flex items-center justify-between">
          <div className="flex items-center gap-2u min-w-0">
            <span className="truncate text-xs text-agrilt-text-secondary">
              {listing.profiles.full_name}
            </span>
            {listing.profiles.district && (
              <>
                <span className="text-agrilt-text-tertiary">·</span>
                <span className="truncate text-xs text-agrilt-text-tertiary">
                  {listing.profiles.district}
                </span>
              </>
            )}
          </div>

          {/* Stock indicator */}
          <div className="flex items-center gap-1.5 shrink-0">
            <span
              className={`h-1.5 w-1.5 rounded-full ${getStockColor(listing.stock)}`}
              aria-label={`Stock: ${listing.stock} units`}
            />
            <span className="text-[10px] text-agrilt-text-tertiary tabular-nums">
              {listing.stock}
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export const ListingCard = React.memo(ListingCardInner);
