const { get } = require("..");
const { Subscription, Plan, UsageRecords } = require("../model");

class BillingService {
  static async getActiveSubscriptions(userId) {
    return Subscription.findOne({
      where: { userId, isActive: true },
      include: Plan,
    });
  }

  static async getMonthlyUsage(userId) {
    const { star, end } = getCurrentMonthDateRange();
    return await UsageRecords.sum("usedUnits", {
      where: {
        userId,
        createdAt: {
          [Op.gte]: start,
          [Op.lte]: end,
        },
      },
    });
  }

  static async getCurrentUsage(userId) {
    const subscription = await this.getActiveSubscriptions(userId);
    if (!subscription) {
      throw new Error("No active subscription found for the user.");
    }
    const totalUsed = await this.getMonthlyUsage(userId);
    return {
      totalUsed,
      remainingUnits: Math.max(subscription.Plan.monthlyQuota - totalUsed, 0),
      plan: subscription.Plan,
    };
  }

  static async getBillingInfo(userId) {
    const subscription = await this.getActiveSubscriptions(userId);
    if (!subscription) {
      throw new Error("No active subscription found for the user.");
    }
    const totalUsed = await this.getMonthlyUsage(userId);
    const quota = subscription.Plan.monthlyQuota;
    const extraUnits = Math.max(totalUsed - quota, 0);
    const extraCharges = Number(
      extraUnits * subscription.Plan.extraUnitCharge
    ).toFixed(2);
    return {
      totalUsed,
      PlanQuota: quota,
      extraUnits,
      extraCharges,
      plan: subscription.Plan,
    };
  }
}

module.exports = BillingService;
