const express = require("express");
const { sessions } = require("../../shared/mock-data");

const sessionRouter = express.Router();

sessionRouter.get("/", (_req, res) => {
  res.json({ data: sessions });
});

sessionRouter.get("/:sessionId", (req, res) => {
  const session = sessions.find((item) => item.id === req.params.sessionId);
  res.json({ data: session ?? null });
});

module.exports = { sessionRouter };
