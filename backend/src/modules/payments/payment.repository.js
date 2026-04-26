async function createPaymentRecord(client, input) {
  const result = await client.query(
    `
      insert into public.payments (
        tenant_id,
        transaction_id,
        provider,
        provider_request_id,
        provider_reference,
        status,
        request_payload,
        response_payload
      )
      values ($1, $2, $3, $4, $5, 'initiated', $6::jsonb, $7::jsonb)
      returning *
    `,
    [
      input.tenantId ?? null,
      input.transactionId,
      input.provider,
      input.providerRequestId,
      input.providerReference,
      JSON.stringify(input.requestPayload ?? {}),
      JSON.stringify(input.responsePayload ?? {})
    ]
  );

  return result.rows[0];
}

async function updatePaymentStatus(client, transactionId, status, extra = {}) {
  const result = await client.query(
    `
      update public.payments
      set
        status = $2,
        provider_transaction_id = coalesce($3, provider_transaction_id),
        provider_reference = coalesce($4, provider_reference),
        response_payload = coalesce($5::jsonb, response_payload),
        webhook_payload = coalesce($6::jsonb, webhook_payload),
        verified_at = case when $2 = 'verified' then now() else verified_at end,
        failed_at = case when $2 = 'failed' then now() else failed_at end
      where transaction_id = $1
      returning *
    `,
    [
      transactionId,
      status,
      extra.providerTransactionId ?? null,
      extra.providerReference ?? null,
      extra.responsePayload ? JSON.stringify(extra.responsePayload) : null,
      extra.webhookPayload ? JSON.stringify(extra.webhookPayload) : null
    ]
  );

  return result.rows[0];
}

module.exports = {
  createPaymentRecord,
  updatePaymentStatus
};
