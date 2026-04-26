create extension if not exists "pgcrypto";

create type public.admin_role as enum ('owner', 'staff');
create type public.transaction_status as enum (
  'pending',
  'verifying',
  'completed',
  'failed',
  'expired',
  'refunded'
);
create type public.payment_status as enum (
  'initiated',
  'pending',
  'verified',
  'failed',
  'refunded'
);
create type public.session_status as enum (
  'queued',
  'active',
  'expired',
  'terminated'
);
create type public.voucher_status as enum (
  'unused',
  'reserved',
  'used',
  'expired',
  'revoked'
);
create type public.router_status as enum ('online', 'offline', 'maintenance');
create type public.tenant_status as enum ('active', 'suspended');

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table public.users (
  id uuid primary key default gen_random_uuid(),
  phone varchar(20) not null,
  full_name varchar(120),
  email varchar(255),
  referral_code varchar(50),
  is_active boolean not null default true,
  last_seen_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint users_phone_unique unique (phone),
  constraint users_email_unique unique (email),
  constraint users_referral_code_unique unique (referral_code)
);

create table public.tenants (
  id uuid primary key default gen_random_uuid(),
  name varchar(160) not null,
  slug varchar(80) not null,
  status public.tenant_status not null default 'active',
  contact_name varchar(120),
  contact_phone varchar(20),
  contact_email varchar(255),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint tenants_slug_unique unique (slug)
);

create table public.sites (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  name varchar(160) not null,
  code varchar(60) not null,
  location_text varchar(255),
  timezone varchar(80) not null default 'Africa/Kampala',
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint sites_tenant_code_unique unique (tenant_id, code)
);

create table public.routers (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null references public.sites(id) on delete cascade,
  name varchar(120) not null,
  router_identifier varchar(120) not null,
  vendor varchar(50) not null default 'mikrotik',
  management_ip inet,
  api_base_url text,
  status public.router_status not null default 'offline',
  metadata jsonb not null default '{}'::jsonb,
  last_seen_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint routers_identifier_unique unique (router_identifier)
);

create table public.admins (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid references public.tenants(id) on delete set null,
  email varchar(255) not null,
  password_hash text not null,
  display_name varchar(120) not null,
  role public.admin_role not null default 'staff',
  is_active boolean not null default true,
  last_login_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint admins_email_unique unique (email)
);

create table public.packages (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid references public.tenants(id) on delete cascade,
  code varchar(50) not null,
  name varchar(120) not null,
  description text,
  duration_minutes integer not null,
  price_ugx integer not null,
  data_limit_mb integer,
  bandwidth_down_kbps integer,
  bandwidth_up_kbps integer,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_by_admin_id uuid references public.admins(id) on delete set null,
  updated_by_admin_id uuid references public.admins(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint packages_tenant_code_unique unique (tenant_id, code),
  constraint packages_duration_positive check (duration_minutes > 0),
  constraint packages_price_positive check (price_ugx >= 0),
  constraint packages_data_limit_positive check (data_limit_mb is null or data_limit_mb >= 0)
);

create table public.devices (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid references public.tenants(id) on delete set null,
  site_id uuid references public.sites(id) on delete set null,
  user_id uuid references public.users(id) on delete set null,
  mac_address varchar(64),
  device_fingerprint text,
  ip_address inet,
  captive_portal_session_id varchar(120),
  router_site_code varchar(50),
  first_seen_at timestamptz not null default now(),
  last_seen_at timestamptz,
  is_blocked boolean not null default false,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.transactions (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid references public.tenants(id) on delete set null,
  site_id uuid references public.sites(id) on delete set null,
  router_id uuid references public.routers(id) on delete set null,
  user_id uuid references public.users(id) on delete set null,
  package_id uuid references public.packages(id) on delete restrict,
  device_id uuid references public.devices(id) on delete set null,
  phone varchar(20) not null,
  amount_ugx integer not null,
  currency varchar(10) not null default 'UGX',
  status public.transaction_status not null default 'pending',
  provider varchar(50) not null,
  external_reference varchar(120),
  internal_reference varchar(120) not null,
  idempotency_key varchar(120),
  failure_reason text,
  paid_at timestamptz,
  expires_at timestamptz,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint transactions_internal_reference_unique unique (internal_reference),
  constraint transactions_idempotency_key_unique unique (idempotency_key),
  constraint transactions_amount_positive check (amount_ugx >= 0)
);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid references public.tenants(id) on delete set null,
  transaction_id uuid not null references public.transactions(id) on delete cascade,
  provider varchar(50) not null,
  provider_request_id varchar(120),
  provider_transaction_id varchar(120),
  provider_reference varchar(120),
  status public.payment_status not null default 'initiated',
  request_payload jsonb not null default '{}'::jsonb,
  response_payload jsonb not null default '{}'::jsonb,
  webhook_payload jsonb,
  verified_at timestamptz,
  failed_at timestamptz,
  refunded_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.vouchers (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid references public.tenants(id) on delete set null,
  site_id uuid references public.sites(id) on delete set null,
  transaction_id uuid references public.transactions(id) on delete set null,
  package_id uuid not null references public.packages(id) on delete restrict,
  device_id uuid references public.devices(id) on delete set null,
  user_id uuid references public.users(id) on delete set null,
  code varchar(100) not null,
  status public.voucher_status not null default 'unused',
  generated_at timestamptz not null default now(),
  activated_at timestamptz,
  expires_at timestamptz,
  used_at timestamptz,
  revoked_at timestamptz,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint vouchers_code_unique unique (code)
);

create table public.sessions (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid references public.tenants(id) on delete set null,
  site_id uuid references public.sites(id) on delete set null,
  router_id uuid references public.routers(id) on delete set null,
  user_id uuid references public.users(id) on delete set null,
  device_id uuid references public.devices(id) on delete set null,
  transaction_id uuid references public.transactions(id) on delete set null,
  voucher_id uuid references public.vouchers(id) on delete set null,
  package_id uuid not null references public.packages(id) on delete restrict,
  phone varchar(20) not null,
  status public.session_status not null default 'queued',
  started_at timestamptz,
  expires_at timestamptz,
  ended_at timestamptz,
  last_activity_at timestamptz,
  reconnect_count integer not null default 0,
  session_ip inet,
  mac_address varchar(64),
  hotspot_provider varchar(50) not null default 'mikrotik',
  hotspot_session_ref varchar(120),
  bytes_in bigint not null default 0,
  bytes_out bigint not null default 0,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint sessions_reconnect_count_positive check (reconnect_count >= 0),
  constraint sessions_bytes_in_positive check (bytes_in >= 0),
  constraint sessions_bytes_out_positive check (bytes_out >= 0)
);

create table public.reports (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid references public.tenants(id) on delete set null,
  admin_id uuid references public.admins(id) on delete set null,
  report_type varchar(50) not null,
  title varchar(160) not null,
  report_date date,
  period_start timestamptz,
  period_end timestamptz,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.usage_logs (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid references public.tenants(id) on delete set null,
  site_id uuid references public.sites(id) on delete set null,
  router_id uuid references public.routers(id) on delete set null,
  session_id uuid not null references public.sessions(id) on delete cascade,
  upload_bytes bigint not null default 0,
  download_bytes bigint not null default 0,
  session_seconds integer not null default 0,
  throughput_kbps integer,
  logged_at timestamptz not null default now(),

  constraint usage_logs_upload_bytes_positive check (upload_bytes >= 0),
  constraint usage_logs_download_bytes_positive check (download_bytes >= 0),
  constraint usage_logs_session_seconds_positive check (session_seconds >= 0)
);

create index idx_users_phone on public.users(phone);
create index idx_users_created_at on public.users(created_at desc);

create index idx_tenants_slug on public.tenants(slug);
create index idx_tenants_status on public.tenants(status);

create index idx_sites_tenant_id on public.sites(tenant_id);
create index idx_sites_code on public.sites(code);

create index idx_routers_site_id on public.routers(site_id);
create index idx_routers_status on public.routers(status);

create index idx_admins_role on public.admins(role);
create index idx_admins_is_active on public.admins(is_active);
create index idx_admins_tenant_id on public.admins(tenant_id);

create index idx_packages_is_active_sort_order on public.packages(is_active, sort_order);
create index idx_packages_price on public.packages(price_ugx);
create index idx_packages_tenant_id on public.packages(tenant_id);

create index idx_devices_user_id on public.devices(user_id);
create index idx_devices_mac_address on public.devices(mac_address);
create index idx_devices_last_seen_at on public.devices(last_seen_at desc);
create index idx_devices_router_site_code on public.devices(router_site_code);
create index idx_devices_tenant_site on public.devices(tenant_id, site_id);

create index idx_transactions_tenant_id on public.transactions(tenant_id);
create index idx_transactions_site_id on public.transactions(site_id);
create index idx_transactions_router_id on public.transactions(router_id);
create index idx_transactions_user_id on public.transactions(user_id);
create index idx_transactions_package_id on public.transactions(package_id);
create index idx_transactions_device_id on public.transactions(device_id);
create index idx_transactions_phone on public.transactions(phone);
create index idx_transactions_status on public.transactions(status);
create index idx_transactions_provider on public.transactions(provider);
create index idx_transactions_created_at on public.transactions(created_at desc);
create index idx_transactions_paid_at on public.transactions(paid_at desc);

create index idx_payments_transaction_id on public.payments(transaction_id);
create index idx_payments_tenant_id on public.payments(tenant_id);
create index idx_payments_status on public.payments(status);
create index idx_payments_provider on public.payments(provider);
create index idx_payments_provider_transaction_id on public.payments(provider_transaction_id);
create index idx_payments_verified_at on public.payments(verified_at desc);

create index idx_vouchers_transaction_id on public.vouchers(transaction_id);
create index idx_vouchers_tenant_site on public.vouchers(tenant_id, site_id);
create index idx_vouchers_package_id on public.vouchers(package_id);
create index idx_vouchers_user_id on public.vouchers(user_id);
create index idx_vouchers_device_id on public.vouchers(device_id);
create index idx_vouchers_status on public.vouchers(status);
create index idx_vouchers_expires_at on public.vouchers(expires_at);

create index idx_sessions_tenant_id on public.sessions(tenant_id);
create index idx_sessions_site_id on public.sessions(site_id);
create index idx_sessions_router_id on public.sessions(router_id);
create index idx_sessions_user_id on public.sessions(user_id);
create index idx_sessions_device_id on public.sessions(device_id);
create index idx_sessions_transaction_id on public.sessions(transaction_id);
create index idx_sessions_voucher_id on public.sessions(voucher_id);
create index idx_sessions_package_id on public.sessions(package_id);
create index idx_sessions_status on public.sessions(status);
create index idx_sessions_phone on public.sessions(phone);
create index idx_sessions_expires_at on public.sessions(expires_at);
create index idx_sessions_last_activity_at on public.sessions(last_activity_at desc);
create index idx_sessions_hotspot_session_ref on public.sessions(hotspot_session_ref);

create index idx_reports_tenant_id on public.reports(tenant_id);
create index idx_reports_admin_id on public.reports(admin_id);
create index idx_reports_report_type on public.reports(report_type);
create index idx_reports_created_at on public.reports(created_at desc);

create index idx_usage_logs_session_id on public.usage_logs(session_id);
create index idx_usage_logs_tenant_site on public.usage_logs(tenant_id, site_id);
create index idx_usage_logs_logged_at on public.usage_logs(logged_at desc);

create trigger set_users_updated_at
before update on public.users
for each row execute function public.set_updated_at();

create trigger set_admins_updated_at
before update on public.admins
for each row execute function public.set_updated_at();

create trigger set_tenants_updated_at
before update on public.tenants
for each row execute function public.set_updated_at();

create trigger set_sites_updated_at
before update on public.sites
for each row execute function public.set_updated_at();

create trigger set_routers_updated_at
before update on public.routers
for each row execute function public.set_updated_at();

create trigger set_packages_updated_at
before update on public.packages
for each row execute function public.set_updated_at();

create trigger set_devices_updated_at
before update on public.devices
for each row execute function public.set_updated_at();

create trigger set_transactions_updated_at
before update on public.transactions
for each row execute function public.set_updated_at();

create trigger set_payments_updated_at
before update on public.payments
for each row execute function public.set_updated_at();

create trigger set_vouchers_updated_at
before update on public.vouchers
for each row execute function public.set_updated_at();

create trigger set_sessions_updated_at
before update on public.sessions
for each row execute function public.set_updated_at();
