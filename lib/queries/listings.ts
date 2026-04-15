'use server';

import { z } from 'zod';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import type { ListingWithSeller, TablesInsert, TablesUpdate } from '@/types/database';

// ============================================================
// Zod Schemas
// ============================================================

const ListingFilterSchema = z.object({
  type: z.enum(['PRODUCE', 'EQUIPMENT']).optional(),
  category: z.string().optional(),
  district: z.string().optional(),
  search: z.string().optional(),
  cursor: z.string().uuid().optional(),
  limit: z.number().int().min(1).max(50).default(12),
});

const CreateListingSchema = z.object({
  type: z.enum(['PRODUCE', 'EQUIPMENT']),
  title: z.string().min(3).max(200),
  description: z.string().max(2000).optional(),
  category: z.string().min(1).max(100),
  price: z.number().positive(),
  price_unit: z.string().min(1).max(20),
  currency: z.string().default('UGX'),
  quantity: z.number().positive().optional(),
  stock: z.number().int().nonnegative().default(0),
  images: z.array(z.string().url()).default([]),
  district: z.string().optional(),
  latitude: z.number().min(-90).max(90).optional(),
  longitude: z.number().min(-180).max(180).optional(),
  expiry_date: z.string().datetime().optional(),
  metadata: z.record(z.string(), z.unknown()).default({}),
});

const UpdateListingSchema = CreateListingSchema.partial().omit({ type: true });

export type ListingFilters = z.infer<typeof ListingFilterSchema>;
export type CreateListingInput = z.infer<typeof CreateListingSchema>;
export type UpdateListingInput = z.infer<typeof UpdateListingSchema>;

// ============================================================
// Queries
// ============================================================

export interface PaginatedListings {
  data: ListingWithSeller[];
  nextCursor: string | null;
  hasMore: boolean;
}

export async function getListings(
  filters?: Partial<ListingFilters>
): Promise<PaginatedListings> {
  const parsed = ListingFilterSchema.parse(filters ?? {});
  const supabase = createSupabaseServerClient();

  let query = supabase
    .from('listings')
    .select('*, profiles(full_name, district, avatar_url)')
    .eq('is_active', true)
    .order('is_featured', { ascending: false })
    .order('created_at', { ascending: false })
    .limit(parsed.limit + 1);

  if (parsed.type) {
    query = query.eq('type', parsed.type);
  }

  if (parsed.category) {
    query = query.eq('category', parsed.category);
  }

  if (parsed.district) {
    query = query.eq('district', parsed.district);
  }

  if (parsed.search) {
    query = query.textSearch('title', parsed.search, {
      type: 'websearch',
      config: 'english',
    });
  }

  if (parsed.cursor) {
    query = query.lt('id', parsed.cursor);
  }

  const { data, error } = await query;

  if (error) {
    throw new Error(`Failed to fetch listings: ${error.message}`);
  }

  const rows = data ?? [];
  const hasMore = rows.length > parsed.limit;
  const items = rows.slice(0, parsed.limit) as unknown as ListingWithSeller[];
  const nextCursor = hasMore && items.length > 0 ? items[items.length - 1].id : null;

  return { data: items, nextCursor, hasMore };
}

export async function getListingById(id: string): Promise<ListingWithSeller | null> {
  const parsed = z.string().uuid().parse(id);
  const supabase = createSupabaseServerClient();

  const { data, error } = await supabase
    .from('listings')
    .select('*, profiles(full_name, district, avatar_url)')
    .eq('id', parsed)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null;
    throw new Error(`Failed to fetch listing: ${error.message}`);
  }

  return data as unknown as ListingWithSeller;
}

// ============================================================
// Mutations (Server Actions)
// ============================================================

export async function createListing(input: CreateListingInput) {
  const parsed = CreateListingSchema.parse(input);
  const supabase = createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error('Authentication required');
  }

  const insertData: TablesInsert<'listings'> = {
    seller_id: user.id,
    type: parsed.type,
    title: parsed.title,
    description: parsed.description,
    category: parsed.category,
    price: parsed.price,
    price_unit: parsed.price_unit,
    currency: parsed.currency,
    quantity: parsed.quantity,
    stock: parsed.stock,
    images: parsed.images,
    district: parsed.district,
    latitude: parsed.latitude,
    longitude: parsed.longitude,
    expiry_date: parsed.expiry_date,
    metadata: parsed.metadata as unknown as TablesInsert<'listings'>['metadata'],
  };

  const { data, error } = await supabase
    .from('listings')
    .insert(insertData)
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to create listing: ${error.message}`);
  }

  return data;
}

export async function updateListing(id: string, input: UpdateListingInput) {
  const listingId = z.string().uuid().parse(id);
  const parsed = UpdateListingSchema.parse(input);
  const supabase = createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error('Authentication required');
  }

  const updateData: TablesUpdate<'listings'> = {};
  if (parsed.title !== undefined) updateData.title = parsed.title;
  if (parsed.description !== undefined) updateData.description = parsed.description;
  if (parsed.category !== undefined) updateData.category = parsed.category;
  if (parsed.price !== undefined) updateData.price = parsed.price;
  if (parsed.price_unit !== undefined) updateData.price_unit = parsed.price_unit;
  if (parsed.currency !== undefined) updateData.currency = parsed.currency;
  if (parsed.quantity !== undefined) updateData.quantity = parsed.quantity;
  if (parsed.stock !== undefined) updateData.stock = parsed.stock;
  if (parsed.images !== undefined) updateData.images = parsed.images;
  if (parsed.district !== undefined) updateData.district = parsed.district;
  if (parsed.latitude !== undefined) updateData.latitude = parsed.latitude;
  if (parsed.longitude !== undefined) updateData.longitude = parsed.longitude;
  if (parsed.expiry_date !== undefined) updateData.expiry_date = parsed.expiry_date;
  if (parsed.metadata !== undefined) updateData.metadata = parsed.metadata as unknown as TablesUpdate<'listings'>['metadata'];

  const { data, error } = await supabase
    .from('listings')
    .update(updateData)
    .eq('id', listingId)
    .eq('seller_id', user.id)
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to update listing: ${error.message}`);
  }

  return data;
}

export async function deleteListing(id: string) {
  const listingId = z.string().uuid().parse(id);
  const supabase = createSupabaseServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error('Authentication required');
  }

  const { error } = await supabase
    .from('listings')
    .delete()
    .eq('id', listingId)
    .eq('seller_id', user.id);

  if (error) {
    throw new Error(`Failed to delete listing: ${error.message}`);
  }

  return { success: true };
}
