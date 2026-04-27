create extension if not exists pgcrypto;

create table public.titles (
  slug text primary key,
  title text not null,
  series_slug text,
  volume_number int,
  status text not null check (status in ('available','coming_soon')),
  storage_key text,
  stripe_price_id text,
  price_usd numeric(10,2),
  created_at timestamptz not null default now()
);
alter table public.titles enable row level security;
create policy "titles_anon_read" on public.titles for select to anon using (true);

create table public.bundles (
  slug text primary key,
  series_slug text not null,
  title text not null,
  stripe_price_id text not null,
  price_usd numeric(10,2) not null,
  included_title_slugs text[] not null,
  future_grant_title_slugs text[] not null default '{}',
  created_at timestamptz not null default now()
);
alter table public.bundles enable row level security;
create policy "bundles_anon_read" on public.bundles for select to anon using (true);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  stripe_session_id text not null unique,
  stripe_payment_intent_id text,
  customer_email text not null,
  amount_total_cents int not null,
  currency text not null,
  status text not null check (status in ('pending','paid','refunded')) default 'pending',
  utm jsonb,
  created_at timestamptz not null default now(),
  paid_at timestamptz
);
alter table public.orders enable row level security;

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  title_slug text not null references public.titles(slug),
  source text not null check (source in ('title','bundle')),
  bundle_slug text,
  storage_key text not null,
  created_at timestamptz not null default now()
);
alter table public.order_items enable row level security;

create index order_items_order_id_idx on public.order_items(order_id);
create index orders_customer_email_idx on public.orders(customer_email);

create table public.downloads (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  order_item_id uuid not null references public.order_items(id) on delete cascade,
  signed_url_expires_at timestamptz not null,
  ip text,
  user_agent text,
  created_at timestamptz not null default now()
);
alter table public.downloads enable row level security;

create table public.notify_signups (
  id uuid primary key default gen_random_uuid(),
  title_slug text not null references public.titles(slug),
  email text not null,
  utm jsonb,
  notified_at timestamptz,
  created_at timestamptz not null default now(),
  unique (title_slug, email)
);
alter table public.notify_signups enable row level security;

create table public.webhook_events (
  id uuid primary key default gen_random_uuid(),
  stripe_event_id text not null unique,
  event_type text not null,
  payload jsonb not null,
  processed_at timestamptz,
  created_at timestamptz not null default now()
);
alter table public.webhook_events enable row level security;

insert into public.titles (slug, title, series_slug, volume_number, status, storage_key, stripe_price_id, price_usd)
values
  ('stop-getting-burned', 'Stop Getting Burned', null, null, 'available', 'fulfillment/stop-getting-burned/Stop_Getting_Burned_Bundle.zip', null, null),
  ('wrench-ledger-cleaning', 'The Residential Cleaning Company Playbook', 'wrench-and-ledger', 1, 'available', 'fulfillment/wrench-ledger-cleaning/Wrench_Ledger_Cleaning_Bundle.zip', null, null),
  ('wrench-ledger-drains', 'The Residential Drain Company Playbook', 'wrench-and-ledger', 2, 'available', 'fulfillment/wrench-ledger-drains/Wrench_Ledger_Drains_Bundle.zip', null, null),
  ('wrench-ledger-handyman', 'The Residential Handyman Playbook', 'wrench-and-ledger', 3, 'available', 'fulfillment/wrench-ledger-handyman/Wrench_Ledger_Handyman_Bundle.zip', null, null),
  ('wrench-ledger-landscaping', 'The Residential Landscaping Playbook', 'wrench-and-ledger', 4, 'available', 'fulfillment/wrench-ledger-landscaping/Wrench_Ledger_Landscaping_Bundle.zip', null, null),
  ('wrench-ledger-fire-life-safety', 'The Fire Life Safety Playbook', 'wrench-and-ledger', 5, 'coming_soon', null, null, null)
on conflict (slug) do update set
  title = excluded.title,
  series_slug = excluded.series_slug,
  volume_number = excluded.volume_number,
  status = excluded.status,
  storage_key = excluded.storage_key,
  stripe_price_id = excluded.stripe_price_id,
  price_usd = excluded.price_usd;

insert into public.bundles (slug, series_slug, title, stripe_price_id, price_usd, included_title_slugs, future_grant_title_slugs)
values
  ('wrench-and-ledger-bundle',
   'wrench-and-ledger',
   'Wrench & Ledger - 4-Volume Bundle',
   'PLACEHOLDER_SET_BEFORE_LAUNCH',
   0.00,
   ARRAY['wrench-ledger-cleaning','wrench-ledger-drains','wrench-ledger-handyman','wrench-ledger-landscaping']::text[],
   ARRAY['wrench-ledger-fire-life-safety']::text[])
on conflict (slug) do update set
  series_slug = excluded.series_slug,
  title = excluded.title,
  stripe_price_id = excluded.stripe_price_id,
  price_usd = excluded.price_usd,
  included_title_slugs = excluded.included_title_slugs,
  future_grant_title_slugs = excluded.future_grant_title_slugs;
