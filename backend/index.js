const exprees = require("express");
const dotenv = require("dotenv");
const { sequelize } = require("./model");
dotenv.config();
const app = exprees();

app.use(exprees.json());

const usageRoutes = require("./routes/usage.routes");
app.use("/api", usageRoutes);

const userRoutes = require("./routes/user.routes");
app.use("/api", userRoutes);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

sequelize.sync().then(() => {
  console.log("Database synced...");
});

(async () => {
  try {
    await sequelize.authenticate();
    console.log("Connection has been established successfully.");
    await sequelize.sync();
    console.log("Database synced successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
})();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

module.exports = app;
