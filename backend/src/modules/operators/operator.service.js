const { z } = require("zod");
const { withTransaction, query } = require("../../db/query");
const { listOperationalSessions, updateSessionState, createManualVoucher, blacklistDevice } = require("./operator.repository");

const extendSessionSchema = z.object({
  minutes: z.coerce.number().int().positive().max(10080)
});

const voucherSchema = z.object({
  tenantId: z.string().uuid().optional(),
  siteId: z.string().uuid().optional(),
  packageId: z.string().min(1),
  code: z.string().min(4),
  expiresAt: z.string().datetime().optional()
});

async function getOperationsOverview() {
  const sessions = await withTransaction((client) => listOperationalSessions(client));
  return { data: sessions };
}

async function disconnectSession(sessionId) {
  return withTransaction((client) =>
    updateSessionState(client, sessionId, "terminated", { endedAt: new Date().toISOString() })
  );
}

async function pauseSession(sessionId) {
  return withTransaction((client) =>
    updateSessionState(client, sessionId, "queued")
  );
}

async function extendSession(sessionId, payload) {
  const { minutes } = extendSessionSchema.parse(payload);

  return withTransaction(async (client) => {
    const current = await client.query(`select * from public.sessions where id = $1 limit 1`, [sessionId]);
    const session = current.rows[0];

    if (!session) {
      throw new Error("Session not found");
    }

    const base = session.expires_at ? new Date(session.expires_at).getTime() : Date.now();
    const expiresAt = new Date(base + minutes * 60 * 1000).toISOString();

    return updateSessionState(client, sessionId, null, { expiresAt });
  });
}

async function issueFreeVoucher(payload) {
  const input = voucherSchema.parse(payload);
  return withTransaction((client) =>
    createManualVoucher(client, {
      ...input,
      metadata: {
        issuedBy: "operator-tool",
        voucherType: "free"
      }
    })
  );
}

async function blacklistDeviceById(deviceId) {
  return withTransaction((client) =>
    blacklistDevice(client, deviceId, {
      blacklistedAt: new Date().toISOString(),
      reason: "operator-action"
    })
  );
}

async function getTenantTopology() {
  const result = await query(
    `
      select
        t.id as tenant_id,
        t.name as tenant_name,
        s.id as site_id,
        s.name as site_name,
        r.id as router_id,
        r.name as router_name,
        r.status as router_status
      from public.tenants t
      left join public.sites s on s.tenant_id = t.id
      left join public.routers r on r.site_id = s.id
      order by t.name asc, s.name asc nulls last, r.name asc nulls last
    `
  );

  return { data: result.rows };
}

module.exports = {
  getOperationsOverview,
  disconnectSession,
  pauseSession,
  extendSession,
  issueFreeVoucher,
  blacklistDeviceById,
  getTenantTopology
};
