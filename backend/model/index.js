const sequelize = require("../config/database");
const { DataTypes } = require("sequelize");

const User = require("./User")(sequelize, DataTypes);
const Plan = require("./Plan")(sequelize, DataTypes);
const Subscription = require("./Subscription")(sequelize, DataTypes);
const UsageRecords = require("./UsageRecords")(sequelize, DataTypes);

User.hasMany(UsageRecords, { foreignKey: "userId" });
UsageRecords.belongsTo(User, { foreignKey: "userId" });

User.hasMany(Subscription, { foreignKey: "userId" });
Subscription.belongsTo(User, { foreignKey: "userId" });

Plan.hasMany(Subscription, { foreignKey: "planId" });
Subscription.belongsTo(Plan, { foreignKey: "planId" });

module.exports = {
  sequelize,
  User,
  Plan,
  Subscription,
  UsageRecords,
};
