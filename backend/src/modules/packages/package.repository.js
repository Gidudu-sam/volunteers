async function findPackageByCodeOrId(client, packageId, tenantId = null) {
  const result = await client.query(
    `
      select
        id,
        tenant_id,
        code,
        name,
        duration_minutes,
        price_ugx
      from public.packages
      where (code = $1 or id::text = $1)
        and ($2::uuid is null or tenant_id = $2 or tenant_id is null)
      limit 1
    `,
    [packageId, tenantId]
  );

  return result.rows[0] ?? null;
}

module.exports = { findPackageByCodeOrId };
