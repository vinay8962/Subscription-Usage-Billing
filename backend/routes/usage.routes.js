const router = require("express").Router();
const { createUsage } = require("../controller/usage.controller");

router.post("/usage", createUsage);

module.exports = router;
