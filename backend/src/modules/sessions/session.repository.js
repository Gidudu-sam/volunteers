async function createSession(client, input) {
  const result = await client.query(
    `
      insert into public.sessions (
        tenant_id,
        site_id,
        router_id,
        user_id,
        device_id,
        transaction_id,
        voucher_id,
        package_id,
        phone,
        status,
        started_at,
        expires_at,
        last_activity_at,
        session_ip,
        mac_address,
        hotspot_provider,
        hotspot_session_ref,
        metadata
      )
      values ($1, $2, $3, $4, $5, $6, $7, $8, 'active', now(), $9, now(), null, $10, $11, $12, $13::jsonb)
      returning *
    `,
    [
      input.tenantId ?? null,
      input.siteId ?? null,
      input.routerId ?? null,
      input.userId,
      input.deviceId,
      input.transactionId,
      input.voucherId,
      input.packageId,
      input.phone,
      input.expiresAt,
      input.macAddress ?? null,
      input.hotspotProvider ?? "mikrotik",
      input.hotspotSessionRef,
      JSON.stringify(input.metadata ?? {})
    ]
  );

  return result.rows[0];
}

async function findSessionByTransactionId(client, transactionId) {
  const result = await client.query(
    `
      select *
      from public.sessions
      where transaction_id = $1
      limit 1
    `,
    [transactionId]
  );

  return result.rows[0] ?? null;
}

module.exports = {
  createSession,
  findSessionByTransactionId
};
