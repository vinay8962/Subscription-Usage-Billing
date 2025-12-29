const UsageService = require("../service/usage.service");

exports.createUsage = async (req, res) => {
  try {
    const record = await UsageService.createUsageRecord(req.body);
    res.status(201).json(record);
  } catch (error) {
    res
      .status(500)
      .json({ error: "Internal Server Error", details: error.message });
  }
};
