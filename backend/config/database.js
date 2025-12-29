const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("subscriptionbilling", "root", "root", {
  host: "localhost",
  dialect: "mysql",
});

module.exports = sequelize;
