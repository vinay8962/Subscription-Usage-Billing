module.exports = (sequelize, DataTypes) =>
  sequelize.define("Plan", {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    monthlyQuota: { type: DataTypes.INTEGER, allowNull: false },
    extraChargePerUnit: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  });
