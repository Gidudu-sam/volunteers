const express = require("express");
const {
  getOperationsOverview,
  disconnectSession,
  pauseSession,
  extendSession,
  issueFreeVoucher,
  blacklistDeviceById,
  getTenantTopology
} = require("./operator.service");
const { authenticateAdmin, authorizeRoles } = require("../../shared/auth");

const operatorRouter = express.Router();

operatorRouter.use(authenticateAdmin);

operatorRouter.get("/sessions", async (_req, res, next) => {
  try {
    res.json(await getOperationsOverview());
  } catch (error) {
    next(error);
  }
});

operatorRouter.post("/sessions/:sessionId/disconnect", authorizeRoles("owner", "staff"), async (req, res, next) => {
  try {
    res.json({ data: await disconnectSession(req.params.sessionId) });
  } catch (error) {
    next(error);
  }
});

operatorRouter.post("/sessions/:sessionId/pause", authorizeRoles("owner", "staff"), async (req, res, next) => {
  try {
    res.json({ data: await pauseSession(req.params.sessionId) });
  } catch (error) {
    next(error);
  }
});

operatorRouter.post("/sessions/:sessionId/extend", authorizeRoles("owner", "staff"), async (req, res, next) => {
  try {
    res.json({ data: await extendSession(req.params.sessionId, req.body) });
  } catch (error) {
    next(error);
  }
});

operatorRouter.post("/vouchers/free", authorizeRoles("owner", "staff"), async (req, res, next) => {
  try {
    res.status(201).json({ data: await issueFreeVoucher(req.body) });
  } catch (error) {
    next(error);
  }
});

operatorRouter.post("/devices/:deviceId/blacklist", authorizeRoles("owner", "staff"), async (req, res, next) => {
  try {
    res.json({ data: await blacklistDeviceById(req.params.deviceId) });
  } catch (error) {
    next(error);
  }
});

operatorRouter.get("/topology", authorizeRoles("owner", "staff"), async (_req, res, next) => {
  try {
    res.json(await getTenantTopology());
  } catch (error) {
    next(error);
  }
});

module.exports = { operatorRouter };
