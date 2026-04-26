const express = require("express");
const cors = require("cors");
const { apiRouter } = require("./routes");

function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.json({
      service: "wifipay-backend",
      status: "ok"
    });
  });

  app.use("/api/v1", apiRouter);

  app.use((err, _req, res, _next) => {
    console.error(err);
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
      error: err.message || "Internal server error"
    });
  });

  return app;
}

module.exports = { createApp };
