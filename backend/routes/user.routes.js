const router = require("express").Router();
const e = require("express");
const {
  getCurrentUsage,
  getBillingInfo,
  createUser,
} = require("../controller/user.controller");

router.get("/users/:id/current-usage", getCurrentUsage);

router.post("/users", createUser);

router.get("/users/:id/billing-summary", getBillingInfo);

module.exports = router;
