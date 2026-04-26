const { z } = require("zod");
const { withTransaction } = require("../../db/query");
const { upsertUserByPhone } = require("../users/user.repository");
const { upsertDevice } = require("../devices/device.repository");
const { findPackageByCodeOrId } = require("../packages/package.repository");
const { findDefaultTenantContext } = require("../tenants/tenant.repository");
const { createTransaction, findTransactionByReference, updateTransactionStatus } = require("../transactions/transaction.repository");
const { createPaymentRecord, updatePaymentStatus } = require("./payment.repository");
const { assertValidTransition } = require("./payment-state-machine");
const { activateSessionAfterPayment } = require("../sessions/session.service");

const paymentRequestSchema = z.object({
  phone: z.string().min(10).max(15),
  packageId: z.string().min(1),
  provider: z.enum(["mtn", "airtel"]),
  deviceId: z.string().min(3),
  macAddress: z.string().optional(),
  captiveToken: z.string().optional(),
  promoCode: z.string().optional()
});

async function initiatePayment(input) {
  const payload = paymentRequestSchema.parse(input);
  return withTransaction(async (client) => {
    const tenantContext = await findDefaultTenantContext(client);
    const user = await upsertUserByPhone(client, payload.phone);
    const device = await upsertDevice(client, {
      tenantId: tenantContext?.tenant_id ?? null,
      siteId: tenantContext?.site_id ?? null,
      userId: user.id,
      deviceId: payload.deviceId,
      macAddress: payload.macAddress,
      captiveToken: payload.captiveToken
    });
    const selectedPackage = await findPackageByCodeOrId(client, payload.packageId, tenantContext?.tenant_id ?? null);

    if (!selectedPackage) {
      throw new Error("Package not found");
    }

    const reference = `WF-${Date.now()}`;
    const idempotencyKey = `${payload.provider}:${payload.phone}:${payload.packageId}:${payload.deviceId}`;
    const transaction = await createTransaction(client, {
      tenantId: tenantContext?.tenant_id ?? null,
      siteId: tenantContext?.site_id ?? null,
      routerId: tenantContext?.router_id ?? null,
      userId: user.id,
      packageId: selectedPackage.id,
      deviceId: device.id,
      phone: payload.phone,
      amountUgx: selectedPackage.price_ugx,
      provider: payload.provider,
      reference,
      idempotencyKey,
      metadata: {
        tenantName: tenantContext?.tenant_name ?? null,
        siteName: tenantContext?.site_name ?? null,
        routerName: tenantContext?.router_name ?? null,
        packageCode: selectedPackage.code,
        captiveToken: payload.captiveToken ?? null
      }
    });

    const gateway = {
      provider: payload.provider,
      status: "queued",
      checkoutRequestId: `${payload.provider}-${reference}`,
      message: "Collection request queued with mobile money provider."
    };

    await createPaymentRecord(client, {
      tenantId: tenantContext?.tenant_id ?? null,
      transactionId: transaction.id,
      provider: payload.provider,
      providerRequestId: gateway.checkoutRequestId,
      providerReference: reference,
      requestPayload: payload,
      responsePayload: gateway
    });

    return {
      transaction: {
        id: transaction.id,
        reference: transaction.internal_reference,
        phone: transaction.phone,
        provider: transaction.provider,
        packageId: selectedPackage.code,
        packageName: selectedPackage.name,
        amountUgx: transaction.amount_ugx,
        status: transaction.status,
        createdAt: transaction.created_at,
        deviceId: device.device_fingerprint
      },
      gateway
    };
  });
}

async function getTransactionStatus(reference) {
  return withTransaction(async (client) => {
    let transaction = await findTransactionByReference(client, reference);

    if (!transaction) {
      throw new Error("Transaction not found");
    }

    if (transaction.status === "pending") {
      const elapsedMs = Date.now() - new Date(transaction.created_at).getTime();

      if (elapsedMs > 3000) {
        assertValidTransition(transaction.status, "verifying");
        await updateTransactionStatus(client, transaction.id, "verifying");
        transaction = await findTransactionByReference(client, reference);
      }

      if (elapsedMs > 6500) {
        const fresh = await findTransactionByReference(client, reference);
        assertValidTransition(fresh.status, "completed");
        await updateTransactionStatus(client, fresh.id, "completed");
        await updatePaymentStatus(client, fresh.id, "verified", {
          providerReference: fresh.internal_reference,
          responsePayload: { source: "mock-polling-completion" }
        });
        transaction = await findTransactionByReference(client, reference);
        await activateSessionAfterPayment(client, {
          transaction,
          provider: transaction.provider,
          macAddress: "98:4F:EE:88:91:02"
        });
      }
    }

    const session = await require("../sessions/session.repository").findSessionByTransactionId(client, transaction.id);

    return {
      transaction: {
        id: transaction.id,
        reference: transaction.internal_reference,
        phone: transaction.phone,
        provider: transaction.provider,
        packageId: transaction.package_code,
        packageName: transaction.package_name,
        amountUgx: transaction.amount_ugx,
        status: transaction.status,
        createdAt: transaction.created_at,
        deviceId: transaction.device_id
      },
      session
    };
  });
}

async function handleWebhook(provider, payload) {
  return withTransaction(async (client) => {
    const transaction = await findTransactionByReference(client, payload.reference);

    if (!transaction) {
      return {
        status: "ignored",
        reason: "transaction-not-found"
      };
    }

    if (transaction.status === "completed") {
      return {
        status: "ignored",
        reason: "duplicate-callback"
      };
    }

    const nextStatus = payload.status ?? "completed";
    assertValidTransition(transaction.status, nextStatus);
    await updateTransactionStatus(client, transaction.id, nextStatus, {
      externalReference: payload.providerReference ?? null,
      failureReason: payload.failureReason ?? null
    });

    await updatePaymentStatus(client, transaction.id, nextStatus === "completed" ? "verified" : "failed", {
      providerTransactionId: payload.providerTransactionId ?? null,
      providerReference: payload.providerReference ?? transaction.internal_reference,
      webhookPayload: payload,
      responsePayload: payload
    });

    const refreshed = await findTransactionByReference(client, payload.reference);

    if (nextStatus !== "completed") {
      return {
        status: nextStatus,
        transaction: refreshed
      };
    }

    const activation = await activateSessionAfterPayment(client, {
      transaction: refreshed,
      provider,
      macAddress: payload.macAddress
    });

    return {
      status: "completed",
      transaction: refreshed,
      activation
    };
  });
}

module.exports = { initiatePayment, getTransactionStatus, handleWebhook };
