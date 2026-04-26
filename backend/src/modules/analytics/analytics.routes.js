const express = require("express");
const { revenueSeries } = require("../../shared/mock-data");

const analyticsRouter = express.Router();

analyticsRouter.get("/revenue", (_req, res) => {
  res.json({ data: revenueSeries });
});

module.exports = { analyticsRouter };
