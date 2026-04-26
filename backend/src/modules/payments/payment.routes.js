const express = require("express");
const { initiatePayment, getTransactionStatus, handleWebhook } = require("./payment.service");
const { preventDuplicateWebhook, rateLimit, requireWebhookKey } = require("../../shared/security");

const paymentRouter = express.Router();

paymentRouter.post(
  "/initiate",
  rateLimit({
    windowMs: 60 * 1000,
    maxRequests: 20,
    keyFn: (req) => `pay-init:${req.ip}`
  }),
  async (req, res, next) => {
    try {
      const result = await initiatePayment(req.body);
      res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  }
);

paymentRouter.post("/webhooks/:provider", requireWebhookKey, preventDuplicateWebhook, async (req, res, next) => {
  try {
    const result = await handleWebhook(req.params.provider, req.body);
    res.json(result);
  } catch (error) {
    next(error);
  }
});

paymentRouter.get("/transactions/:reference", async (req, res, next) => {
  try {
    const result = await getTransactionStatus(req.params.reference);
    res.json(result);
  } catch (error) {
    next(error);
  }
});

paymentRouter.post("/refunds/:transactionId", (_req, res) => {
  res.status(202).json({
    status: "queued",
    message: "Refund scaffolding placeholder created."
  });
});

module.exports = { paymentRouter };
