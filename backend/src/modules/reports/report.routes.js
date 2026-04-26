const express = require("express");

const reportRouter = express.Router();

reportRouter.get("/payouts", (_req, res) => {
  res.json({
    data: [
      {
        id: "payout-1",
        status: "pending",
        amountUgx: 1220000,
        period: "2026-04"
      }
    ]
  });
});

module.exports = { reportRouter };
