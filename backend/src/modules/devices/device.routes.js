const express = require("express");

const deviceRouter = express.Router();

deviceRouter.get("/", (_req, res) => {
  res.json({
    data: [
      {
        id: "dev-apple-12",
        macAddress: "98:4F:EE:88:91:02",
        lastSeenAt: "2026-04-26T10:20:00Z",
        reconnectPolicy: "resume-active-session"
      }
    ]
  });
});

module.exports = { deviceRouter };
