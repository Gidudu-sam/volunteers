const express = require("express");

const promoRouter = express.Router();

promoRouter.get("/", (_req, res) => {
  res.json({
    data: [
      {
        id: "promo-welcome",
        code: "WELCOME10",
        discountType: "percentage",
        discountValue: 10,
        active: true
      }
    ]
  });
});

module.exports = { promoRouter };
