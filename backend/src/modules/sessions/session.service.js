const { createVoucher } = require("../vouchers/voucher.repository");
const { createSession, findSessionByTransactionId } = require("./session.repository");

async function activateSessionAfterPayment(client, { transaction, provider, macAddress }) {
  const existingSession = await findSessionByTransactionId(client, transaction.id);

  if (existingSession) {
    return {
      session: existingSession,
      hotspot: {
        provider,
        authorizationStatus: "already-authorized",
        boundToDevice: true,
        etaSeconds: 0
      }
    };
  }

  const durationMinutes = transaction.duration_minutes ?? 60;
  const expiresAt = new Date(Date.now() + durationMinutes * 60 * 1000).toISOString();

  const voucher = await createVoucher(client, {
    tenantId: transaction.tenant_id,
    siteId: transaction.site_id,
    transactionId: transaction.id,
    packageId: transaction.package_id,
    deviceId: transaction.device_id,
    userId: transaction.user_id,
    code: `WF-AUTO-${transaction.internal_reference.slice(-4)}`,
    expiresAt
  });

  const session = await createSession(client, {
    tenantId: transaction.tenant_id,
    siteId: transaction.site_id,
    routerId: transaction.router_id,
    userId: transaction.user_id,
    deviceId: transaction.device_id,
    transactionId: transaction.id,
    voucherId: voucher.id,
    packageId: transaction.package_id,
    phone: transaction.phone,
    expiresAt,
    macAddress: macAddress ?? null,
    hotspotProvider: provider === "airtel" ? "radius" : "mikrotik",
    hotspotSessionRef: `hotspot-${transaction.internal_reference}`,
    metadata: {
      activationMode: "simulated",
      packageCode: transaction.package_code
    }
  });

  return {
    session,
    hotspot: {
      provider: session.hotspot_provider,
      authorizationStatus: "authorized",
      boundToDevice: true,
      etaSeconds: 30
    }
  };
}

module.exports = { activateSessionAfterPayment };
