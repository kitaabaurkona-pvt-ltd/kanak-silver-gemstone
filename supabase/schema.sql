-- Kanak Silver & Gemstone: Supabase schema
-- Run in Supabase → SQL Editor, then run seed.sql to load the starter catalogue.

-- PRODUCTS ------------------------------------------------------------------
create table if not exists public.products (
  id text primary key,
  slug text unique not null,
  sku text unique not null,
  name text not null,
  category text not null,
  style text,
  motif text default 'plain',
  metal text not null,
  gemstone text default 'None',
  gem_color text,
  price integer not null check (price >= 0),
  mrp integer not null check (mrp >= 0),
  rating numeric(2,1) default 4.8,
  review_count integer default 0,
  badges text[] default '{}',
  occasions text[] default '{}',
  themes text[] default '{}',
  gender text default 'women',
  collections text[] default '{}',
  sizes text[] default '{}',
  weight text,
  dimensions text,
  description text,
  images text[] default '{}',          -- public image URLs, e.g. from a Supabase Storage bucket named "products"
  popularity integer default 0,
  stock integer default 0,
  is_active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create index if not exists products_category_idx on public.products (category);
alter table public.products enable row level security;
drop policy if exists "Products are public" on public.products;
create policy "Products are public" on public.products for select using (is_active = true);

-- ORDERS --------------------------------------------------------------------
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text unique not null,
  user_id uuid references auth.users(id) on delete set null,
  status text not null default 'confirmed', -- pending_payment | confirmed | shipped | delivered | cancelled | returned
  payment_method text not null,
  payment_ref text,
  email text not null,
  phone text not null,
  shipping_address jsonb not null,
  gift_wrap boolean default false,
  gift_message text,
  coupon_code text,
  subtotal integer not null,
  discount integer default 0,
  shipping_fee integer default 0,
  gift_wrap_fee integer default 0,
  total integer not null,
  created_at timestamptz default now()
);
create table if not exists public.order_items (
  id bigint generated always as identity primary key,
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id text references public.products(id),
  name text not null,
  sku text,
  size text,
  qty integer not null check (qty > 0),
  price integer not null,
  mrp integer not null
);
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
-- Orders are created server-side with the service role key. Customers can only read their own.
drop policy if exists "Users read own orders" on public.orders;
create policy "Users read own orders" on public.orders for select using (auth.uid() = user_id);
drop policy if exists "Users read own order items" on public.order_items;
create policy "Users read own order items" on public.order_items for select
  using (exists (select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid()));

-- ADDRESSES -----------------------------------------------------------------
create table if not exists public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  phone text not null,
  line1 text not null,
  line2 text,
  city text not null,
  state text not null,
  pincode text not null,
  is_default boolean default false,
  created_at timestamptz default now()
);
alter table public.addresses enable row level security;
drop policy if exists "Users manage own addresses" on public.addresses;
create policy "Users manage own addresses" on public.addresses for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- WISHLIST (ready for syncing across devices) --------------------------------
create table if not exists public.wishlist (
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id text not null references public.products(id) on delete cascade,
  created_at timestamptz default now(),
  primary key (user_id, product_id)
);
alter table public.wishlist enable row level security;
drop policy if exists "Users manage own wishlist" on public.wishlist;
create policy "Users manage own wishlist" on public.wishlist for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- REVIEWS -------------------------------------------------------------------
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  product_id text not null references public.products(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  author text not null,
  city text,
  rating integer not null check (rating between 1 and 5),
  title text,
  body text,
  approved boolean default false,
  created_at timestamptz default now()
);
alter table public.reviews enable row level security;
drop policy if exists "Approved reviews are public" on public.reviews;
create policy "Approved reviews are public" on public.reviews for select using (approved = true);
drop policy if exists "Users write own reviews" on public.reviews;
create policy "Users write own reviews" on public.reviews for insert with check (auth.uid() = user_id);

-- NEWSLETTER & CONTACT (insert-only from the website) --------------------------
create table if not exists public.newsletter_subscribers (
  email text primary key,
  created_at timestamptz default now()
);
alter table public.newsletter_subscribers enable row level security;
drop policy if exists "Anyone can subscribe" on public.newsletter_subscribers;
create policy "Anyone can subscribe" on public.newsletter_subscribers for insert with check (char_length(email) <= 254);

create table if not exists public.contact_messages (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) <= 200),
  email text not null check (char_length(email) <= 254),
  phone text,
  topic text,
  message text not null check (char_length(message) <= 4000),
  created_at timestamptz default now()
);
alter table public.contact_messages enable row level security;
drop policy if exists "Anyone can send a message" on public.contact_messages;
create policy "Anyone can send a message" on public.contact_messages for insert with check (true);
