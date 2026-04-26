async function findDefaultTenantContext(client) {
  const result = await client.query(
    `
      select
        t.id as tenant_id,
        t.name as tenant_name,
        s.id as site_id,
        s.name as site_name,
        r.id as router_id,
        r.name as router_name,
        r.vendor as router_vendor
      from public.tenants t
      left join public.sites s on s.tenant_id = t.id and s.is_active = true
      left join public.routers r on r.site_id = s.id
      where t.status = 'active'
      order by t.created_at asc, s.created_at asc nulls last, r.created_at asc nulls last
      limit 1
    `
  );

  return result.rows[0] ?? null;
}

async function listTenantTopology(client) {
  const result = await client.query(
    `
      select
        t.id as tenant_id,
        t.name as tenant_name,
        t.slug,
        s.id as site_id,
        s.name as site_name,
        s.code as site_code,
        r.id as router_id,
        r.name as router_name,
        r.status as router_status
      from public.tenants t
      left join public.sites s on s.tenant_id = t.id
      left join public.routers r on r.site_id = s.id
      order by t.name asc, s.name asc nulls last, r.name asc nulls last
    `
  );

  return result.rows;
}

module.exports = {
  findDefaultTenantContext,
  listTenantTopology
};
