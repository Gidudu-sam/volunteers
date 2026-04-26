create extension if not exists "pgcrypto";

create type public.role_type as enum ('owner', 'staff');
create type public.payment_provider as enum ('mtn', 'airtel');
create type public.transaction_status as enum ('pending', 'verifying', 'completed', 'failed', 'refunded');
create type public.session_status as enum ('queued', 'active', 'expired');

create table public.users (
  id uuid primary key default gen_random_uuid(),
  phone text unique not null,
  full_name text,
  referral_code text unique,
  created_at timestamptz not null default now()
);

create table public.admins (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid not null,
  email text unique not null,
  role public.role_type not null default 'staff',
  created_at timestamptz not null default now()
);

create table public.packages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  duration_minutes integer not null,
  price_ugx integer not null,
  data_cap_gb numeric,
  speed_profile text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.devices (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete set null,
  mac_address text,
  device_fingerprint text,
  captive_token text,
  created_at timestamptz not null default now()
);

create table public.transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete set null,
  package_id uuid references public.packages(id) on delete set null,
  device_id uuid references public.devices(id) on delete set null,
  phone text not null,
  provider public.payment_provider not null,
  status public.transaction_status not null default 'pending',
  amount_ugx integer not null,
  reference text unique not null,
  provider_reference text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  transaction_id uuid not null references public.transactions(id) on delete cascade,
  request_payload jsonb not null default '{}'::jsonb,
  response_payload jsonb not null default '{}'::jsonb,
  webhook_payload jsonb,
  verified_at timestamptz
);

create table public.vouchers (
  id uuid primary key default gen_random_uuid(),
  package_id uuid references public.packages(id) on delete set null,
  transaction_id uuid references public.transactions(id) on delete set null,
  code text unique not null,
  status text not null default 'unused',
  expires_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.sessions (
  id uuid primary key default gen_random_uuid(),
  transaction_id uuid references public.transactions(id) on delete set null,
  voucher_id uuid references public.vouchers(id) on delete set null,
  device_id uuid references public.devices(id) on delete set null,
  phone text not null,
  status public.session_status not null default 'queued',
  hotspot_adapter text not null default 'mikrotik',
  started_at timestamptz,
  expires_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.reports (
  id uuid primary key default gen_random_uuid(),
  report_type text not null,
  payload jsonb not null default '{}'::jsonb,
  generated_by uuid references public.admins(id) on delete set null,
  created_at timestamptz not null default now()
);

alter table public.admins enable row level security;
alter table public.transactions enable row level security;
alter table public.sessions enable row level security;

create policy "Admins can read transactions"
  on public.transactions
  for select
  using (true);

create policy "Admins can read sessions"
  on public.sessions
  for select
  using (true);
