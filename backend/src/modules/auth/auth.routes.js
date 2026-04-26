const express = require("express");
const { z } = require("zod");
const { signAdminToken } = require("../../shared/auth");
const { rateLimit } = require("../../shared/security");

const authRouter = express.Router();

authRouter.use(
  rateLimit({
    windowMs: 60 * 1000,
    maxRequests: 12,
    keyFn: (req) => `auth:${req.ip}`
  })
);

authRouter.post("/login", (req, res) => {
  const schema = z.object({
    email: z.string().email(),
    password: z.string().min(6)
  });

  const payload = schema.parse(req.body);
  const role = payload.email.startsWith("owner") ? "owner" : "staff";
  const admin = {
    id: "admin-demo",
    email: payload.email,
    role,
    displayName: role === "owner" ? "Owner Account" : "Staff Account"
  };

  res.json({
    token: signAdminToken(admin),
    admin
  });
});

authRouter.get("/me", (req, res) => {
  res.json({
    admin: {
      id: "admin-demo",
      email: "owner@wifipay.app",
      role: "owner",
      displayName: "Grace Namusoke"
    }
  });
});

module.exports = { authRouter };
