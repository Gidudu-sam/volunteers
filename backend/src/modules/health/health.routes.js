const express = require("express");

const healthRouter = express.Router();

healthRouter.get("/", (_req, res) => {
  res.json({
    status: "ok",
    service: "wifipay-backend",
    timestamp: new Date().toISOString()
  });
});

module.exports = { healthRouter };
