insert into tenants (name, slug, status, contact_name, contact_phone, contact_email) values
  ('WiFiPay Demo Tenant', 'demo-tenant', 'active', 'Grace Namusoke', '0772001122', 'owner@wifipay.app');

insert into sites (tenant_id, name, code, location_text, timezone)
select id, 'Demo Main Site', 'MAIN', 'Kampala Demo Site', 'Africa/Kampala'
from tenants
where slug = 'demo-tenant';

insert into routers (site_id, name, router_identifier, vendor, management_ip, api_base_url, status, metadata)
select s.id, 'Demo MikroTik Router', 'RTR-DEMO-001', 'mikrotik', '10.10.10.1', 'http://10.10.10.1/rest', 'online', '{"ssid":"WiFiPay Demo"}'::jsonb
from sites s
join tenants t on t.id = s.tenant_id
where t.slug = 'demo-tenant' and s.code = 'MAIN';

insert into admins (email, password_hash, role, display_name) values
  ('owner@wifipay.app', '$2b$10$placeholderhash', 'owner', 'Grace Namusoke'),
  ('staff@wifipay.app', '$2b$10$placeholderhash', 'staff', 'Operations Staff');

insert into packages (tenant_id, code, name, description, duration_minutes, price_ugx, data_limit_mb, bandwidth_down_kbps, bandwidth_up_kbps)
select t.id, v.code, v.name, v.description, v.duration_minutes, v.price_ugx, v.data_limit_mb, v.bandwidth_down_kbps, v.bandwidth_up_kbps
from tenants t
cross join (
  values
    ('pkg-30m', '30 Minutes', 'Quick access for messaging and light browsing.', 30, 500, 1024, 10000, 5000),
    ('pkg-1h', '1 Hour', 'Balanced access for work and streaming.', 60, 1000, 2048, 15000, 7000),
    ('pkg-3h', '3 Hours', 'Ideal for extended browsing sessions.', 180, 2500, 5120, 20000, 10000),
    ('pkg-day', 'Full Day', 'All day hotspot access.', 1440, 5000, 20480, 25000, 12000),
    ('pkg-week', 'Weekly', 'Best for repeat customers and residents.', 10080, 20000, null, 30000, 15000)
) as v(code, name, description, duration_minutes, price_ugx, data_limit_mb, bandwidth_down_kbps, bandwidth_up_kbps)
where t.slug = 'demo-tenant';

insert into promo_codes (code, discount_type, discount_value, usage_limit, starts_at, ends_at, is_active) values
  ('WELCOME10', 'percentage', 10, 500, now(), now() + interval '30 days', true);
