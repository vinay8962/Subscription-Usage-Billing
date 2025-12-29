const { UsageRecords } = require("../model");

class UsageService {
  static async createUsageRecord(payload) {
    return UsageRecords.create(payload);
  }
}
module.exports = UsageService;
