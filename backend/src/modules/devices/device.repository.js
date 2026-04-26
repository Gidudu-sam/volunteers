async function upsertDevice(client, input) {
  const existing = await client.query(
    `
      select id, user_id, mac_address, device_fingerprint, captive_portal_session_id
      from public.devices
      where device_fingerprint = $1
         or ($2::varchar is not null and mac_address = $2)
      order by created_at asc
      limit 1
    `,
    [input.deviceId, input.macAddress ?? null]
  );

  if (existing.rows[0]) {
    const updated = await client.query(
      `
        update public.devices
        set
          tenant_id = coalesce($2, tenant_id),
          site_id = coalesce($3, site_id),
          user_id = coalesce($4, user_id),
          mac_address = coalesce($4, mac_address),
          captive_portal_session_id = coalesce($6, captive_portal_session_id),
          last_seen_at = now()
        where id = $1
        returning *
      `,
      [
        existing.rows[0].id,
        input.tenantId ?? null,
        input.siteId ?? null,
        input.userId ?? null,
        input.macAddress ?? null,
        input.captiveToken ?? null
      ]
    );

    return updated.rows[0];
  }

  const inserted = await client.query(
    `
      insert into public.devices (
        tenant_id,
        site_id,
        user_id,
        mac_address,
        device_fingerprint,
        captive_portal_session_id,
        first_seen_at,
        last_seen_at
      )
      values ($1, $2, $3, $4, $5, $6, now(), now())
      returning *
    `,
    [
      input.tenantId ?? null,
      input.siteId ?? null,
      input.userId ?? null,
      input.macAddress ?? null,
      input.deviceId,
      input.captiveToken ?? null
    ]
  );

  return inserted.rows[0];
}

module.exports = { upsertDevice };
