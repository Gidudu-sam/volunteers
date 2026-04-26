const express = require("express");
const { dashboardSummary, sessions, transactions } = require("../../shared/mock-data");

const dashboardRouter = express.Router();

dashboardRouter.get("/summary", (_req, res) => {
  res.json({
    metrics: dashboardSummary,
    activeSessions: sessions,
    recentTransactions: transactions.slice(0, 10)
  });
});

module.exports = { dashboardRouter };
