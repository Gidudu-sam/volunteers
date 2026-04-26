async function listOperationalSessions(client) {
  const result = await client.query(
    `
      select
        s.id,
        s.phone,
        s.status,
        s.started_at,
        s.expires_at,
        s.mac_address,
        s.hotspot_provider,
        p.name as package_name,
        t.internal_reference as transaction_reference
      from public.sessions s
      left join public.packages p on p.id = s.package_id
      left join public.transactions t on t.id = s.transaction_id
      order by s.created_at desc
      limit 100
    `
  );

  return result.rows;
}

async function updateSessionState(client, sessionId, status, patch = {}) {
  const fields = [];
  const values = [sessionId];
  let index = 2;

  if (status) {
    fields.push(`status = $${index++}`);
    values.push(status);
  }

  if (patch.expiresAt) {
    fields.push(`expires_at = $${index++}`);
    values.push(patch.expiresAt);
  }

  if (patch.endedAt) {
    fields.push(`ended_at = $${index++}`);
    values.push(patch.endedAt);
  }

  if (fields.length === 0) {
    throw new Error("No session updates requested");
  }

  const result = await client.query(
    `
      update public.sessions
      set ${fields.join(", ")}
      where id = $1
      returning *
    `,
    values
  );

  return result.rows[0] ?? null;
}

async function createManualVoucher(client, input) {
  const result = await client.query(
    `
      insert into public.vouchers (
        tenant_id,
        site_id,
        package_id,
        code,
        status,
        generated_at,
        expires_at,
        metadata
      )
      values ($1, $2, $3, $4, 'unused', now(), $5, $6::jsonb)
      returning *
    `,
    [
      input.tenantId ?? null,
      input.siteId ?? null,
      input.packageId,
      input.code,
      input.expiresAt ?? null,
      JSON.stringify(input.metadata ?? {})
    ]
  );

  return result.rows[0];
}

async function blacklistDevice(client, deviceId, metadata = {}) {
  const result = await client.query(
    `
      update public.devices
      set
        is_blocked = true,
        metadata = coalesce(metadata, '{}'::jsonb) || $2::jsonb
      where id = $1
      returning *
    `,
    [deviceId, JSON.stringify(metadata)]
  );

  return result.rows[0] ?? null;
}

module.exports = {
  listOperationalSessions,
  updateSessionState,
  createManualVoucher,
  blacklistDevice
};
