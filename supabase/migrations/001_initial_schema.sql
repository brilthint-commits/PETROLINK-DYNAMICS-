-- ============================================================
-- AGRILT Systems — Initial Schema Migration
-- Brilt Industries · East Africa Agricultural Super-App
-- ============================================================

-- Enable required extensions
create extension if not exists "citext";

-- ============================================================
-- UTILITY: Auto-update updated_at trigger function
-- ============================================================
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- ============================================================
-- TABLE 1: profiles
-- Extends Supabase auth.users — one profile per auth user
-- ============================================================
create table public.profiles (
  id            uuid primary key references auth.users(id) on delete cascade,
  full_name     text not null,
  phone         text unique,
  role          text not null check (role in ('FARMER','BUYER','PROVIDER','ADMIN')),
  kyc_status    text not null default 'PENDING'
                  check (kyc_status in ('PENDING','APPROVED','REJECTED')),
  kyc_documents jsonb,
  avatar_url    text,
  district      text,
  bio           text,
  language      text not null default 'en',
  is_active     boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- Indexes
create index profiles_role_idx on public.profiles(role);
create index profiles_district_idx on public.profiles(district);
create index profiles_kyc_status_idx on public.profiles(kyc_status);

-- RLS
alter table public.profiles enable row level security;

create policy "Users can read own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Public profiles are readable by authenticated users"
  on public.profiles for select
  to authenticated
  using (is_active = true);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', 'New User'),
    coalesce(new.raw_user_meta_data->>'role', 'BUYER')
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Auto-update updated_at
create trigger profiles_updated_at
  before update on public.profiles
  for each row execute procedure public.set_updated_at();

-- ============================================================
-- TABLE 2: listings
-- Multi-type marketplace: PRODUCE + EQUIPMENT
-- ============================================================
create table public.listings (
  id              uuid primary key default gen_random_uuid(),
  seller_id       uuid not null references public.profiles(id) on delete cascade,
  type            text not null check (type in ('PRODUCE','EQUIPMENT')),
  title           text not null,
  description     text,
  category        text not null,
  price           numeric(12,2) not null check (price > 0),
  price_unit      text not null,
  currency        text not null default 'UGX',
  quantity        numeric(12,2),
  stock           integer not null default 0,
  images          text[] not null default '{}',
  district        text,
  latitude        double precision,
  longitude       double precision,
  expiry_date     timestamptz,
  is_active       boolean not null default true,
  is_featured     boolean not null default false,
  view_count      integer not null default 0,
  metadata        jsonb default '{}',
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

-- Indexes
create index listings_seller_id_idx on public.listings(seller_id);
create index listings_type_idx on public.listings(type);
create index listings_category_idx on public.listings(category);
create index listings_district_idx on public.listings(district);
create index listings_is_active_idx on public.listings(is_active);
create index listings_created_at_idx on public.listings(created_at desc);
create index listings_expiry_date_idx on public.listings(expiry_date)
  where expiry_date is not null;

-- Full-text search index
create index listings_search_idx on public.listings
  using gin(to_tsvector('english', title || ' ' || coalesce(description, '')));

-- RLS
alter table public.listings enable row level security;

create policy "Anyone can read active listings"
  on public.listings for select
  using (is_active = true);

create policy "Sellers can insert own listings"
  on public.listings for insert
  with check (auth.uid() = seller_id);

create policy "Sellers can update own listings"
  on public.listings for update
  using (auth.uid() = seller_id);

create policy "Sellers can delete own listings"
  on public.listings for delete
  using (auth.uid() = seller_id);

-- Auto-update updated_at
create trigger listings_updated_at
  before update on public.listings
  for each row execute procedure public.set_updated_at();

-- ============================================================
-- TABLE 3: orders
-- Marketplace transaction ledger with escrow support
-- ============================================================
create table public.orders (
  id                uuid primary key default gen_random_uuid(),
  buyer_id          uuid not null references public.profiles(id),
  listing_id        uuid not null references public.listings(id),
  quantity          numeric(12,2) not null check (quantity > 0),
  unit_price        numeric(12,2) not null,
  subtotal          numeric(12,2) not null,
  commission        numeric(12,2) not null,
  logistics_fee     numeric(12,2) not null,
  total             numeric(12,2) not null,
  payment_method    text check (payment_method in ('MTN_MOMO','AIRTEL_MONEY','BANK')),
  payment_status    text not null default 'UNPAID'
                      check (payment_status in ('UNPAID','HELD','RELEASED','REFUNDED','FAILED')),
  order_status      text not null default 'PENDING'
                      check (order_status in ('PENDING','CONFIRMED','IN_TRANSIT','DELIVERED','CANCELLED')),
  delivery_address  text,
  tx_reference      text unique,
  status_history    jsonb not null default '[]',
  escrow_released_at timestamptz,
  notes             text,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

-- Indexes
create index orders_buyer_id_idx on public.orders(buyer_id);
create index orders_listing_id_idx on public.orders(listing_id);
create index orders_payment_status_idx on public.orders(payment_status);
create index orders_order_status_idx on public.orders(order_status);

-- RLS
alter table public.orders enable row level security;

create policy "Buyers can read own orders"
  on public.orders for select
  using (auth.uid() = buyer_id);

create policy "Buyers can create orders"
  on public.orders for insert
  with check (auth.uid() = buyer_id);

create policy "Sellers can read orders for their listings"
  on public.orders for select
  using (
    exists (
      select 1 from public.listings
      where listings.id = orders.listing_id
        and listings.seller_id = auth.uid()
    )
  );

-- Auto-update updated_at
create trigger orders_updated_at
  before update on public.orders
  for each row execute procedure public.set_updated_at();
