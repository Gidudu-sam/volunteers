const express = require("express");
const { packages } = require("../../shared/mock-data");

const packageRouter = express.Router();

packageRouter.get("/", (_req, res) => {
  res.json({ data: packages });
});

module.exports = { packageRouter };
